/**
 * Organisations that work with Infobytes Nepal, shown in the "Trusted by" strip.
 *
 * Names and logos are the customers' own. Nothing here says which product or
 * service a customer uses, because that has not been confirmed for any of them:
 * a logo under "ClinicNP customers" would be a claim this list cannot support.
 * `sector` only decides which strip a logo appears in.
 *
 * `width` and `height` are the real pixel size of each file. next/image reserves
 * its box from them, so a wrong value renders the logo at the wrong shape.
 */
export type Customer = {
  name: string;
  logo: string;
  width: number;
  height: number;
  sector: "health" | "business";
};

export const customers: Customer[] = [
  { name: "Buddhi Ganesh Polyclinic Pvt. Ltd.", logo: "/assets/customers/buddhi-ganesh-polyclinic.webp", width: 160, height: 160, sector: "health" },
  { name: "Web Trading Concern Pvt. Ltd.", logo: "/assets/customers/web-trading-concern.webp", width: 415, height: 160, sector: "business" },
  { name: "Koshi Aarogya Healthcare Pvt. Ltd.", logo: "/assets/customers/koshi-aarogya-healthcare.webp", width: 440, height: 138, sector: "health" },
  { name: "National Health Pathology Center Pvt. Ltd.", logo: "/assets/customers/national-health-pathology-center.webp", width: 160, height: 160, sector: "health" },
  { name: "Namo Om Aarogya Healthcare Pvt. Ltd.", logo: "/assets/customers/namo-om-aarogya-healthcare.webp", width: 338, height: 160, sector: "health" },
  { name: "Family Smile Dental Care Center Pvt. Ltd.", logo: "/assets/customers/family-smile-dental-care.webp", width: 140, height: 160, sector: "health" },
  { name: "Tejaswee Pathshala", logo: "/assets/customers/tejaswee-pathshala.webp", width: 158, height: 160, sector: "business" },
  { name: "Edward Trading Pvt. Ltd.", logo: "/assets/customers/edward-trading.webp", width: 440, height: 85, sector: "business" },
  { name: "Himal Health Clinic Pvt. Ltd.", logo: "/assets/customers/himal-health-clinic.webp", width: 292, height: 160, sector: "health" },
  { name: "BSB Global Victory Education Consultancy Pvt. Ltd.", logo: "/assets/customers/bsb-global-victory.webp", width: 156, height: 160, sector: "business" },
  { name: "Nesa World Nepal Pvt. Ltd.", logo: "/assets/customers/nesa-world-nepal.webp", width: 440, height: 112, sector: "business" },
];

export const healthCustomers = customers.filter((customer) => customer.sector === "health");
