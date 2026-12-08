/**
 * Direct answers, comparison tables, and screenshots for the product pages.
 *
 * Kept in code and keyed by path, like `landing-guides.ts`, because a CMS save
 * stores a whole landing page: anything inside the page object would freeze the
 * first time an editor touched it. Everything here renders on pages with a CMS
 * version too.
 *
 * Rules for editing:
 *
 * 1. The first sentence of `answer` has to stand alone. It is the sentence an
 *    answer engine lifts, so it names the category, the product, the country,
 *    and the company.
 * 2. Comparisons are against kinds of tool, never against a named competitor.
 *    We cannot verify another vendor's features, and the table has to stay
 *    fair: rows where our product is the wrong choice stay in.
 * 3. No prices. The products are quoted, and the pages say so.
 * 4. Only features in the product documents. Screenshots use demonstration data.
 */

export type ProductScreen = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

const screen = (file: string, height: number, alt: string, caption: string): ProductScreen => ({
  src: `/assets/products/screens/${file}.webp`,
  width: 1800,
  height,
  alt,
  caption,
});

const S = {
  clinicDashboard: screen(
    "clinicnp-dashboard",
    1125,
    "ClinicNP clinic management software dashboard with sales, patients seen, and stock alerts",
    "Dashboard: sales, patients seen, samples to collect, and stock alerts for the day.",
  ),
  clinicBilling: screen(
    "clinicnp-billing",
    1125,
    "ClinicNP clinic billing screen with a consultation and a medicine on one bill",
    "Billing: a consultation and a medicine on the same bill, paid by cash, QR, or credit.",
  ),
  clinicPatient: screen(
    "clinicnp-patient-card",
    799,
    "ClinicNP patient record showing allergy note, visit history, and files",
    "Patient card: allergy note, visit history, and attached reports.",
  ),
  clinicDayClose: screen(
    "clinicnp-day-close",
    891,
    "ClinicNP day close report with sales split by payment method and department",
    "Day close: the day's sales by payment method and by department.",
  ),
  clinicLab: screen(
    "clinicnp-lab-worklist",
    691,
    "ClinicNP laboratory worklist tracking samples sent to a partner laboratory",
    "Lab worklist: each sample followed from collection to handing the report over.",
  ),
  clinicPayouts: screen(
    "clinicnp-doctor-payouts",
    538,
    "ClinicNP doctor payout report showing each doctor's share",
    "Doctor payouts: each doctor's share, worked out as bills are made.",
  ),
  pharmacyStock: screen(
    "clinicnp-pharmacy-stock",
    504,
    "ClinicNP pharmacy software stock screen with nearest expiry and stock value",
    "Stock: quantity, nearest expiry, and value at cost, with tabs for low and expired stock.",
  ),
  dentalChart: screen(
    "clinicnp-dental-tooth-chart",
    1245,
    "ClinicNP Dental tooth chart with FDI numbering, findings, and tooth surfaces",
    "Tooth chart: tap a tooth, choose the finding and the surfaces, and it is dated and saved.",
  ),
  dentalPatient: screen(
    "clinicnp-dental-patient-card",
    1200,
    "ClinicNP Dental patient card with treatment notes, charges, payments, and dues",
    "Patient card: treatment notes, charge, payment, and due on one line per visit.",
  ),
  dentalBilling: screen(
    "clinicnp-dental-billing",
    950,
    "ClinicNP Dental billing screen with the dentist and dental lab chosen on the bill",
    "Billing: the dentist and the dental lab are chosen on the line itself.",
  ),
  dentalLab: screen(
    "clinicnp-dental-lab-work",
    700,
    "ClinicNP Dental lab list showing a crown and an implant waiting to be sent",
    "Dental lab list: each piece from impression to fitting, with how long it has waited.",
  ),
  labDashboard: screen(
    "nidanyo-dashboard",
    1131,
    "Nidanyo lab software dashboard with patients, billing, pending samples, and revenue",
    "Dashboard: patients, collection, dues, and the work pending at each desk.",
  ),
  labBilling: screen(
    "nidanyo-billing",
    1330,
    "Nidanyo patient registration and lab billing on one screen",
    "Registration and billing: patient, tests, and payment on one screen.",
  ),
  labResults: screen(
    "nidanyo-result-entry",
    1010,
    "Nidanyo result entry with reference ranges and high, low, and critical flags",
    "Result entry: out-of-range values light up as they are typed.",
  ),
  labApproval: screen(
    "nidanyo-approval",
    545,
    "Nidanyo pathologist approval screen with report signatures",
    "Approval: the pathologist signs the report or sends it back with a note.",
  ),
  serviceDashboard: screen(
    "serviol-dashboard",
    1125,
    "Serviol field service management software dashboard with ticket status and engineers",
    "Dashboard: pending and closed tickets, maintenance due, and active engineers.",
  ),
  serviceTickets: screen(
    "serviol-tickets",
    1125,
    "Serviol service ticket list with customer, engineer, and machine",
    "Tickets: every complaint with its customer, engineer, and machine.",
  ),
  servicePlanner: screen(
    "serviol-planner",
    1218,
    "Serviol planner calendar for engineer visits and preventive maintenance",
    "Planner: visits, tickets, and maintenance on one calendar.",
  ),
  serviceContracts: screen(
    "serviol-contracts",
    1125,
    "Serviol AMC and warranty contract screen with expiring machines",
    "Contracts: machines whose warranty, AMC, or CMC has expired or is about to.",
  ),
  servicePms: screen(
    "serviol-preventive-maintenance",
    1125,
    "Serviol preventive maintenance schedule with due alerts",
    "Preventive maintenance: what is due, upcoming, and overdue.",
  ),
  serviceMap: screen(
    "serviol-live-map",
    1125,
    "Serviol live map of field engineer check-ins in Kathmandu Valley",
    "Live map: where each engineer last checked in, with a short remark.",
  ),
} as const;

/** Screenshots on each product page. */
export const productScreens: Record<string, readonly ProductScreen[]> = {
  clinicnp: [
    S.clinicDashboard,
    S.clinicBilling,
    S.clinicPatient,
    S.clinicDayClose,
    S.clinicLab,
    S.clinicPayouts,
    S.dentalChart,
    S.dentalPatient,
  ],
  nidanyo: [S.labDashboard, S.labBilling, S.labResults, S.labApproval],
  serviol: [S.serviceDashboard, S.serviceTickets, S.servicePlanner, S.serviceMap, S.serviceContracts, S.servicePms],
};

export type Comparison = {
  title: string;
  intro: string;
  /**
   * Column headings. Our product is the first column: on a phone only the first
   * one or two are visible before the table scrolls.
   */
  columns: readonly string[];
  rows: ReadonlyArray<{ label: string; cells: readonly string[] }>;
};

export type ProductAnswer = {
  /** Heading of the facts table: "<productName> at a glance". */
  productName: string;
  answer: string;
  facts: ReadonlyArray<{ label: string; value: string }>;
  comparison?: Comparison;
  screens: readonly ProductScreen[];
};

const MADE_BY = { label: "Made and supported by", value: "Infobytes Nepal Pvt. Ltd., Kaushaltar, Bhaktapur" };
const CALENDAR = { label: "Calendar", value: "Bikram Sambat, with a Shrawan to Ashadh fiscal year" };
const CHECK_VENDORS = "Features differ from vendor to vendor, so check any product you shortlist.";

export const productAnswers: Record<string, ProductAnswer> = {
  "/clinic-management-software-in-nepal": {
    productName: "ClinicNP",
    answer:
      "ClinicNP is clinic management software made in Nepal by Infobytes Nepal. It keeps patient records, visits, appointments, billing, pharmacy stock, doctor shares, and lab samples in one system for clinics and polyclinics. Dates are in Bikram Sambat, and billing carries on when the internet is down.",
    facts: [
      MADE_BY,
      { label: "Built for", value: "Clinics, polyclinics, medical centres, dental clinics, and clinics with a pharmacy" },
      { label: "Covers", value: "Patients, visits, appointments, billing, pharmacy, doctor shares, lab samples, and reports" },
      CALENDAR,
      { label: "Without internet", value: "Billing and patient registration keep working and sync later" },
      { label: "Runs on", value: "Counter computer, tablet, or phone" },
      { label: "Getting it", value: "Free demo and a written quotation for your clinic" },
    ],
    comparison: {
      title: "ClinicNP compared with other ways to run a clinic",
      intro: `Most clinics in Nepal choose between these four. ${CHECK_VENDORS}`,
      columns: ["ClinicNP", "Paper register", "Shop billing software", "Hospital system"],
      rows: [
        { label: "One patient record for life", cells: ["Yes", "No", "No", "Yes"] },
        { label: "Consultation and medicines on one bill", cells: ["Yes", "By hand", "Medicines only", "Usually"] },
        { label: "Medicine stock by batch and expiry", cells: ["Yes", "By hand", "Sometimes", "Usually"] },
        { label: "Doctor shares worked out on the bill", cells: ["Yes", "By hand", "No", "Sometimes"] },
        { label: "Samples followed to an outside lab and back", cells: ["Yes", "By hand", "No", "Sometimes"] },
        { label: "Bikram Sambat dates", cells: ["Yes", "Yes", "Sometimes", "Sometimes"] },
        { label: "Billing without internet", cells: ["Yes", "Yes", "Sometimes", "Sometimes"] },
        { label: "Admissions, wards, and beds", cells: ["No", "By hand", "No", "Yes"] },
        { label: "Entering lab results and printing lab reports", cells: ["No, use Nidanyo", "By hand", "No", "Usually"] },
        { label: "Suits", cells: ["Clinics and polyclinics", "A few patients a day", "A shop or counter", "Hospitals that admit patients"] },
      ],
    },
    screens: [S.clinicDashboard, S.clinicBilling, S.clinicPatient, S.clinicDayClose, S.clinicLab, S.clinicPayouts],
  },

  "/pharmacy-software-in-nepal": {
    productName: "ClinicNP for pharmacies",
    answer:
      "ClinicNP is pharmacy software made in Nepal by Infobytes Nepal. It bills medicines by tablet, strip, or box, keeps stock by batch and expiry, sells the oldest expiry first, and blocks expired medicine from sale. It works on its own or together with a clinic, in Bikram Sambat, with or without internet.",
    facts: [
      MADE_BY,
      { label: "Built for", value: "Pharmacies, medical shops, and clinic dispensaries" },
      { label: "Covers", value: "Billing, batch and expiry stock, purchases, supplier ledgers, shelf map, and reports" },
      { label: "Expired stock", value: "Blocked from sale, with warnings at 30, 60, and 90 days" },
      CALENDAR,
      { label: "Without internet", value: "Billing keeps working and syncs later" },
      { label: "Getting it", value: "Free demo and a written quotation for your pharmacy" },
    ],
    comparison: {
      title: "ClinicNP compared with other ways to run a pharmacy",
      intro: CHECK_VENDORS,
      columns: ["ClinicNP", "Notebook or Excel", "General shop software"],
      rows: [
        { label: "Sell by tablet, strip, or box", cells: ["Yes", "By hand", "Sometimes"] },
        { label: "Stock by batch and expiry", cells: ["Yes", "By hand", "Sometimes"] },
        { label: "Expired medicine blocked from sale", cells: ["Yes", "No", "Sometimes"] },
        { label: "Oldest expiry sold first", cells: ["Yes", "No", "Sometimes"] },
        { label: "Reason recorded for every loss", cells: ["Yes", "No", "Rarely"] },
        { label: "Same bill as the doctor's consultation", cells: ["Yes", "No", "No"] },
        { label: "Bikram Sambat dates", cells: ["Yes", "Yes", "Sometimes"] },
        { label: "Suits", cells: ["Pharmacies and clinic dispensaries", "A very small shop", "Shops that also sell other goods"] },
      ],
    },
    screens: [S.clinicBilling, S.clinicDayClose, S.pharmacyStock, S.clinicDashboard],
  },

  "/clinic-and-pharmacy-software-in-nepal": {
    productName: "ClinicNP",
    answer:
      "ClinicNP is clinic and pharmacy software made in Nepal by Infobytes Nepal. A consultation, a lab test, and the medicines leave the counter as one bill with one payment, and the patient record, medicine stock, and accounts stay together. Either half can also be used on its own.",
    facts: [
      MADE_BY,
      { label: "Built for", value: "Clinics and polyclinics that sell medicines" },
      { label: "One bill for", value: "Consultation, diagnostics, lab tests, and medicines" },
      CALENDAR,
      { label: "Without internet", value: "Billing and patient registration keep working and sync later" },
      { label: "Getting it", value: "Free demo and a written quotation for your clinic" },
    ],
    comparison: {
      title: "One system compared with two",
      intro: "What changes when a clinic and its pharmacy stop using separate software.",
      columns: ["ClinicNP", "Separate clinic and pharmacy software"],
      rows: [
        { label: "Bills for one patient visit", cells: ["One", "Two"] },
        { label: "Patient record at the pharmacy counter", cells: ["Yes", "Usually not"] },
        { label: "Day closing", cells: ["Done once", "Done twice, then matched"] },
        { label: "Sales split by medicines, consultation, diagnostics, and lab", cells: ["On one report", "Added up by hand"] },
        { label: "Suits", cells: ["A clinic with its own dispensary", "A pharmacy run as a separate business"] },
      ],
    },
    screens: [S.clinicBilling, S.clinicDashboard, S.pharmacyStock, S.clinicPayouts],
  },

  "/dental-clinic-software-in-nepal": {
    productName: "ClinicNP Dental",
    answer:
      "ClinicNP Dental is dental clinic software made in Nepal by Infobytes Nepal. It combines a tooth chart, treatment notes, billing and dues, appointments, dental lab work, dentist commission, and staff salaries in one system. Dates are in Bikram Sambat, and billing carries on when the internet is down.",
    facts: [
      MADE_BY,
      { label: "Built for", value: "Dental clinics with one or several dentists" },
      { label: "Tooth chart", value: "Adult and milk teeth, FDI numbering, 13 findings, and five surfaces" },
      { label: "Dental lab work", value: "Crowns, dentures, and aligners followed from impression to fitting" },
      { label: "Payments", value: "Cash, QR, or part payment, with dues kept on the patient's card" },
      CALENDAR,
      { label: "Without internet", value: "Billing keeps working and syncs later" },
      { label: "Getting it", value: "Free demo and a written quotation for your clinic" },
    ],
    comparison: {
      title: "ClinicNP Dental compared with other ways to run a dental clinic",
      intro: CHECK_VENDORS,
      columns: ["ClinicNP Dental", "Paper card", "General billing software"],
      rows: [
        { label: "Tooth chart with dated history", cells: ["Yes", "Drawn by hand", "No"] },
        { label: "Treatment notes beside charge and payment", cells: ["Yes", "Yes", "No"] },
        { label: "Dues across several sittings", cells: ["Yes", "Added by hand", "Sometimes"] },
        { label: "Crowns and dentures tracked at the lab", cells: ["Yes", "By phone", "No"] },
        { label: "What each dental lab is owed", cells: ["Yes", "By hand", "No"] },
        { label: "Dentist commission worked out on the bill", cells: ["Yes", "By hand", "No"] },
        { label: "X-rays and photos kept with the visit", cells: ["Yes", "In a folder", "No"] },
        { label: "Admissions, for a dental hospital", cells: ["No", "By hand", "No"] },
      ],
    },
    screens: [S.dentalChart, S.dentalPatient, S.dentalBilling, S.dentalLab],
  },

  "/lab-software-in-nepal": {
    productName: "Nidanyo",
    answer:
      "Nidanyo is lab software made in Nepal by Infobytes Nepal for medical laboratories, pathology labs, and diagnostic centres. It handles patient registration, billing, barcoded samples, result entry, pathologist approval, and reports that patients open by scanning a QR code. Dates can be in Bikram Sambat or AD.",
    facts: [
      MADE_BY,
      { label: "Built for", value: "Medical laboratories, pathology labs, and diagnostic centres" },
      { label: "Covers", value: "Registration, billing, samples, results, approval, reports, dispatch, dues, and finance" },
      { label: "Reports", value: "Signed on your letterhead, with a QR link for the patient's phone" },
      { label: "Payments", value: "Cash, eSewa, Khalti, Fonepay QR, card, or bank" },
      { label: "Calendar", value: "Bikram Sambat or AD" },
      { label: "Runs on", value: "Computer, tablet, or phone" },
      { label: "Getting it", value: "Free demo and a written quotation for your lab" },
    ],
    comparison: {
      title: "Nidanyo compared with other ways to run a lab",
      intro: CHECK_VENDORS,
      columns: ["Nidanyo", "Register and Word reports", "General billing software", "Imported LIMS"],
      rows: [
        { label: "Registration and billing on one screen", cells: ["Yes", "No", "Billing only", "Sometimes"] },
        { label: "Barcode labels for samples", cells: ["Yes", "No", "No", "Usually"] },
        { label: "High, low, and critical results flagged", cells: ["Yes", "By eye", "No", "Usually"] },
        { label: "Pathologist approval before release", cells: ["Yes", "On paper", "No", "Usually"] },
        { label: "Patient opens the report by QR code", cells: ["Yes", "No", "No", "Sometimes"] },
        { label: "eSewa, Khalti, and Fonepay recorded", cells: ["Yes", "By hand", "Sometimes", "Rarely"] },
        { label: "Bikram Sambat dates", cells: ["Yes", "Yes", "Sometimes", "Rarely"] },
        { label: "Suits", cells: ["Medical labs in Nepal", "A few samples a day", "A shop or counter", "Research and industrial labs"] },
      ],
    },
    screens: [S.labDashboard, S.labBilling, S.labResults, S.labApproval],
  },

  "/laboratory-information-management-system-nepal": {
    productName: "Nidanyo",
    answer:
      "Nidanyo is a laboratory information management system (LIMS) made in Nepal by Infobytes Nepal for medical laboratories. It follows each barcoded sample from collection through result entry and pathologist approval to a signed report with a QR code, and records who did each step and when.",
    facts: [
      MADE_BY,
      { label: "Built for", value: "Medical laboratories, pathology labs, and diagnostic centres" },
      { label: "Samples", value: "Barcode labels, with rejections and recollections recorded with a reason" },
      { label: "Results", value: "Reference ranges with high, low, and critical flags" },
      { label: "Control", value: "Pathologist approval, eight roles, and an audit log" },
      { label: "Calendar", value: "Bikram Sambat or AD" },
      { label: "Getting it", value: "Free demo and a written quotation for your lab" },
    ],
    screens: [S.labResults, S.labApproval, S.labDashboard, S.labBilling],
  },

  "/field-service-management-software-in-nepal": {
    productName: "Serviol",
    answer:
      "Serviol is field service management software made in Nepal by Infobytes Nepal. It manages service tickets, engineer visits, preventive maintenance, warranties, and AMC contracts, and shows where engineers last checked in. It suits companies that install and service equipment, such as medical equipment suppliers.",
    facts: [
      MADE_BY,
      { label: "Built for", value: "Companies that install and service equipment at customer sites" },
      { label: "Covers", value: "Tickets, planner, preventive maintenance, contracts, service center, attendance, and live map" },
      { label: "Contracts", value: "Warranty, AMC, CMC, and RRC, with alerts 30 days before expiry" },
      { label: "Proof of work", value: "A service report must be attached before a ticket can be closed" },
      { label: "Runs on", value: "Computer, tablet, or phone" },
      { label: "Getting it", value: "Free demo and a written quotation for your team" },
    ],
    comparison: {
      title: "Serviol compared with other ways to manage service work",
      intro: CHECK_VENDORS,
      columns: ["Serviol", "Phone, chat, and Excel", "Sales CRM", "Helpdesk software"],
      rows: [
        { label: "Complaint with an owner and a status", cells: ["Yes", "No", "Sometimes", "Yes"] },
        { label: "Machine history by serial number", cells: ["Yes", "By hand", "Rarely", "Rarely"] },
        { label: "Warranty, AMC, and CMC tracking", cells: ["Yes", "By hand", "Rarely", "Rarely"] },
        { label: "Maintenance visits created automatically", cells: ["Yes", "No", "Rarely", "Rarely"] },
        { label: "Service report required to close a job", cells: ["Yes", "No", "Rarely", "Rarely"] },
        { label: "Engineer check-ins on a map", cells: ["Yes", "No", "Sometimes", "Rarely"] },
        { label: "Sales pipeline and lead tracking", cells: ["No, use LeadRack", "By hand", "Yes", "No"] },
        { label: "Suits", cells: ["Field service teams", "One or two engineers", "Sales teams", "Remote support teams"] },
      ],
    },
    screens: [S.serviceDashboard, S.serviceTickets, S.servicePlanner, S.serviceMap],
  },

  "/service-management-software-in-nepal": {
    productName: "Serviol",
    answer:
      "Serviol is service management software made in Nepal by Infobytes Nepal. It keeps customers, installed machines, complaints, engineer visits, preventive maintenance, warranties, and AMC contracts in one place for companies that service the equipment they sell.",
    facts: [
      MADE_BY,
      { label: "Built for", value: "Equipment suppliers and after-sales service teams" },
      { label: "Covers", value: "Tickets, machine history, contracts, preventive maintenance, planner, and attendance" },
      { label: "Roles", value: "Admins, managers, and engineers each see what they need" },
      { label: "Runs on", value: "Computer, tablet, or phone" },
      { label: "Getting it", value: "Free demo and a written quotation for your team" },
    ],
    screens: [S.serviceDashboard, S.serviceTickets, S.serviceContracts, S.servicePms],
  },

  "/amc-management-software-nepal": {
    productName: "Serviol",
    answer:
      "Serviol is AMC management software made in Nepal by Infobytes Nepal. It tracks warranty, AMC, CMC, and RRC cover for every installed machine, schedules the preventive maintenance visits, turns each one into a ticket on the due date, and shows contracts that expire in the next 30 days.",
    facts: [
      MADE_BY,
      { label: "Built for", value: "Companies that sell and maintain equipment under contract" },
      { label: "Contract types", value: "Warranty, AMC, CMC, and RRC" },
      { label: "Maintenance visits", value: "Scheduled for the full contract period, with a ticket on the due date" },
      { label: "Renewals", value: "Contracts listed 30 days before they expire" },
      { label: "Getting it", value: "Free demo and a written quotation for your team" },
    ],
    screens: [S.serviceContracts, S.servicePms],
  },
};

export function getProductAnswer(path: string): ProductAnswer | null {
  return productAnswers[path] ?? null;
}

/** The facts and the comparison as Markdown, for `Accept: text/markdown`. */
export function productAnswerToMarkdown({ productName, facts, comparison }: ProductAnswer): string[] {
  const lines = [`## ${productName} at a glance`, "", ...facts.map((fact) => `- **${fact.label}:** ${fact.value}`), ""];
  if (comparison) {
    lines.push(
      `## ${comparison.title}`,
      "",
      comparison.intro,
      "",
      `| | ${comparison.columns.join(" | ")} |`,
      `| --- | ${comparison.columns.map(() => "---").join(" | ")} |`,
      ...comparison.rows.map((row) => `| ${row.label} | ${row.cells.join(" | ")} |`),
      "",
    );
  }
  return lines;
}
