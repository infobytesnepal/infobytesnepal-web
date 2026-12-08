import type { Metadata } from "next";
import ContactForm from "@/components/public/contact-form";
import HeroSection from "@/components/public/hero-section";
import { company } from "@/lib/company";
import { defaultPageContent } from "@/lib/content";
import { getPageSection, getSettings } from "@/lib/data";
import { heroVideo } from "@/lib/hero-video";
import { basicPageMetadata } from "@/lib/seo";
import { stripWhatsAppNumber } from "@/lib/utils";

/**
 * This page renders the phone number, WhatsApp number, and email straight from
 * site settings. Those are the details a customer acts on, and a wrong one is
 * worse than a stale marketing paragraph, so it does not inherit the weekly
 * backstop.
 */
export const revalidate = 21600;

export async function generateMetadata(): Promise<Metadata> {
  return basicPageMetadata({
    route: "/contact",
    title: "Contact Us | Free IT Consultation | Infobytes Nepal",
    description:
      "Talk to Infobytes Nepal about your website, software, or marketing project. Call +977 9843468715 or send your requirement. The first consultation and quote are free.",
  });
}

export default async function ContactPage() {
  const [hero, settings] = await Promise.all([
    getPageSection("contact", "hero", defaultPageContent.contactHero),
    getSettings(),
  ]);
  const displayNumber = hero.whatsappNumber || settings.whatsappNumber;
  const whatsapp = stripWhatsAppNumber(displayNumber);
  const details = [
    { label: "Landline", value: company.landlineLocal, href: `tel:${company.landline.replace(/[^+\d]/g, "")}` },
    { label: "Mobile", value: company.phone, href: `tel:${company.phone.replace(/[^+\d]/g, "")}` },
    ...(whatsapp ? [{ label: "WhatsApp", value: displayNumber.replace(/\s+/g, ""), href: `https://wa.me/${whatsapp}` }] : []),
    { label: "Email", value: company.email, href: `mailto:${company.email}` },
    { label: "Office", value: "Kaushaltar, Bhaktapur, Nepal", href: "" },
  ];

  return (
    <>
      <HeroSection video={heroVideo(hero.backgroundUrl)}>
        <h1 className="text-4xl leading-tight text-deep-navy md:text-5xl">{hero.title}</h1>
        {hero.text && <p className="mt-5 max-w-md text-lg leading-8 text-dark-text/76">{hero.text}</p>}
        <dl className="mt-9 max-w-md border-b border-deep-navy/15">
          {details.map((detail) => (
            <div key={detail.label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] border-t border-deep-navy/15 py-4">
              <dt className="text-dark-text/72">{detail.label}</dt>
              <dd className="break-words font-semibold text-deep-navy">
                {detail.href ? (
                  <a href={detail.href} className="focus-ring rounded transition-colors hover:text-primary-blue">
                    {detail.value}
                  </a>
                ) : (
                  detail.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </HeroSection>

      <section className="page-x bg-white py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-3xl text-deep-navy md:text-4xl">Send us a message</h2>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
