import { Phone } from "lucide-react";
import { company } from "@/lib/company";

/**
 * The floating "Call now" button, bottom left on every public page.
 *
 * A plain `tel:` link with no JavaScript, so it costs the page nothing and
 * works before hydration. Phones show the short label; from `sm` the number is
 * written out too, for desktop visitors who will dial it from another phone.
 * Pages with their own sticky bottom bar (a job's Apply bar) mark it with
 * `data-bottom-bar`, and globals.css lifts this button above it.
 */
export default function CallNowButton() {
  const tel = company.phone.replace(/[^+\d]/g, "");
  const display = company.phone.replace("-", " ");
  return (
    <a
      href={`tel:${tel}`}
      aria-label={`Call Infobytes Nepal on ${display}`}
      className="call-now focus-ring fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 z-40 inline-flex items-center gap-2.5 rounded-[10px] bg-deep-navy py-1.5 pl-1.5 pr-4 text-white ring-1 ring-white/20 transition-colors hover:bg-primary-blue print:hidden sm:bottom-6 sm:left-6"
    >
      <span className="grid h-9 w-9 place-items-center rounded-md bg-primary-green text-deep-navy">
        <Phone aria-hidden="true" className="call-now-icon h-[18px] w-[18px]" strokeWidth={2.25} />
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-semibold">Call now</span>
        <span className="hidden text-xs text-white/75 sm:block">{display}</span>
      </span>
    </a>
  );
}
