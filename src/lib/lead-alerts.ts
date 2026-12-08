import { getCanonicalSiteUrl } from "./utils";

/**
 * Emails the team the moment somebody submits a form on the website.
 *
 * The submission is already saved in the database by the time this runs, so the
 * email is a copy and never the record: a failure here is logged and the visitor
 * is never told about it. Callers schedule it with `after()` so the visitor does
 * not wait for the mail service either.
 *
 * Sends through Resend's HTTP API, which needs no package. Three environment
 * variables, set on the host:
 *
 *   RESEND_API_KEY   required
 *   LEAD_ALERT_TO    required, one address or several separated by commas
 *   LEAD_ALERT_FROM  optional. The default sender only delivers to the address
 *                    that owns the Resend account; set this to an address on our
 *                    own domain once the domain is verified there.
 *
 * With either required variable missing nothing is sent, which is what keeps a
 * local run from emailing anybody.
 */

export type LeadAlert = {
  /** The saved row's id. Makes a retry safe: the same id is delivered once. */
  id: string;
  form: "Get started" | "Contact" | "Service inquiry";
  name: string;
  organizationName?: string;
  contactNumber: string;
  email?: string;
  /** The product or service they picked, where the form asks. */
  interest?: string;
  message?: string;
  /** Where this submission is listed in the CMS. */
  adminPath: string;
};

const endpoint = "https://api.resend.com/emails";
const defaultFrom = "Infobytes Nepal Website <onboarding@resend.dev>";
const retryDelaysMs = [1_000, 4_000];

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Everything a visitor typed that ends up on one line has its line breaks removed. */
function oneLine(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

/** Digits with the country code, or null when it does not look like a phone number. */
function internationalNumber(value: string) {
  const digits = value.replace(/\D/g, "").replace(/^00/, "");
  // A Nepali mobile number as people type it here: ten digits starting 97 or 98.
  if (/^9[678]\d{8}$/.test(digits)) return `977${digits}`;
  if (/^977\d{7,10}$/.test(digits)) return digits;
  if (value.trim().startsWith("+") && digits.length >= 8 && digits.length <= 15) return digits;
  return null;
}

export function buildLeadEmail(lead: LeadAlert, receivedAt = new Date()) {
  const name = oneLine(lead.name);
  const organization = oneLine(lead.organizationName ?? "");
  const interest = oneLine(lead.interest ?? "");
  const received = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kathmandu",
  }).format(receivedAt);

  const subject = `New lead: ${name}${organization ? `, ${organization}` : ""}${interest ? ` (${interest})` : ""}`.slice(0, 180);
  const rows = [
    ["Name", name],
    ["Organisation", organization],
    ["Phone", oneLine(lead.contactNumber)],
    ["Email", oneLine(lead.email ?? "")],
    ["Interested in", interest],
    ["Form", lead.form],
    ["Received", `${received}, Nepal time`],
  ].filter(([, value]) => value);
  const message = lead.message?.trim() ?? "";
  const adminUrl = `${getCanonicalSiteUrl()}${lead.adminPath}`;

  const dial = internationalNumber(lead.contactNumber);
  const plainDigits = lead.contactNumber.replace(/\D/g, "");
  const callHref = dial ? `tel:+${dial}` : plainDigits ? `tel:${plainDigits}` : null;
  const buttons = [
    callHref ? [callHref, "Call now"] : null,
    dial ? [`https://wa.me/${dial}`, "WhatsApp"] : null,
    [adminUrl, "Open in CMS"],
  ].filter((button): button is string[] => Boolean(button));

  const text = [
    ...rows.map(([label, value]) => `${label}: ${value}`),
    ...(message ? ["", "Message:", message] : []),
    "",
    ...buttons.map(([href, label]) => `${label}: ${href}`),
  ].join("\n");

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#1a2233;max-width:560px">
<h1 style="font-size:20px;margin:0 0 16px">New lead from the website</h1>
<table style="border-collapse:collapse;width:100%">${rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 16px 8px 0;border-bottom:1px solid #e3e8f2;color:#5a6478;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:8px 0;border-bottom:1px solid #e3e8f2;font-weight:bold">${escapeHtml(value)}</td></tr>`,
    )
    .join("")}</table>
${message ? `<p style="margin:16px 0 4px;color:#5a6478">Message</p><p style="margin:0;white-space:pre-wrap">${escapeHtml(message)}</p>` : ""}
<p style="margin:24px 0 0">${buttons
    .map(
      ([href, label], index) =>
        `<a href="${escapeHtml(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold;${
          index === 0 ? "background:#0342c5;color:#ffffff" : "background:#eef3fd;color:#0342c5"
        }">${label}</a>`,
    )
    .join("")}</p>
</div>`;

  return { subject, text, html };
}

export async function sendLeadAlert(lead: LeadAlert): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = (process.env.LEAD_ALERT_TO ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  if (!apiKey || !to.length) {
    console.warn("[lead-alert] not sent: RESEND_API_KEY or LEAD_ALERT_TO is not set");
    return false;
  }

  const body = JSON.stringify({
    from: process.env.LEAD_ALERT_FROM?.trim() || defaultFrom,
    to,
    // Pressing reply in the inbox answers the visitor.
    ...(lead.email ? { reply_to: oneLine(lead.email) } : {}),
    ...buildLeadEmail(lead),
  });

  // The logs name the submission by id only, so no visitor's details end up in them.
  for (let attempt = 0; ; attempt += 1) {
    let problem: string;
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "Idempotency-Key": `lead-${lead.id}`,
        },
        body,
        cache: "no-store",
        signal: AbortSignal.timeout(8_000),
      });
      if (response.ok) return true;
      problem = `mail service answered ${response.status}`;
      // A bad key or sender stays wrong however often it is tried.
      const worthRetrying = response.status === 409 || response.status === 429 || response.status >= 500;
      if (!worthRetrying) {
        console.error(`[lead-alert] ${lead.id} not sent: ${problem}`);
        return false;
      }
    } catch (error) {
      problem = error instanceof Error ? error.name : "network error";
    }
    const delay = retryDelaysMs[attempt];
    if (delay === undefined) {
      console.error(`[lead-alert] ${lead.id} not sent after ${attempt + 1} attempts: ${problem}`);
      return false;
    }
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
}
