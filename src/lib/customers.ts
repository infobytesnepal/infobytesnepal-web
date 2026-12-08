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
  { name: "Buddhi Ganesh Polyclinic", logo: "/assets/customers/buddhi-ganesh-polyclinic.webp", width: 260, height: 260, sector: "health" },
  { name: "Web Trading Concern", logo: "/assets/customers/web-trading-concern.webp", width: 560, height: 216, sector: "business" },
  { name: "National Health Pathology Center", logo: "/assets/customers/national-health-pathology-center.webp", width: 260, height: 260, sector: "health" },
  { name: "Namo Om Aarogya Healthcare", logo: "/assets/customers/namo-om-aarogya-healthcare.webp", width: 550, height: 260, sector: "health" },
  { name: "Family Smile Dental Care Center", logo: "/assets/customers/family-smile-dental-care.webp", width: 227, height: 260, sector: "health" },
  { name: "Edward Trading", logo: "/assets/customers/edward-trading.webp", width: 560, height: 108, sector: "business" },
  { name: "Himal Health Clinic", logo: "/assets/customers/himal-health-clinic.webp", width: 475, height: 260, sector: "health" },
  { name: "BSB Global Victory Education Consultancy Pvt. Ltd.", logo: "/assets/customers/bsb-global-victory.webp", width: 254, height: 260, sector: "business" },
  { name: "Nesa World Nepal Pvt. Ltd.", logo: "/assets/customers/nesa-world-nepal.webp", width: 560, height: 143, sector: "business" },
];

export const healthCustomers = customers.filter((customer) => customer.sector === "health");
