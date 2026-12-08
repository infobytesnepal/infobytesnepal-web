import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import ServiceInquiryModal from "./service-inquiry-modal";
import { SiteDirectory } from "@/components/public/internal-links";
import { clusters } from "@/lib/internal-links";
import { serviceCatalog as services } from "@/lib/services";
import { getCanonicalSiteUrl } from "@/lib/utils";

export function generateMetadata(): Metadata {
  const siteUrl = getCanonicalSiteUrl();
  const title = "IT Services in Nepal | Web, Software, SEO | Infobytes Nepal";
  const description =
    "Websites, custom software, SEO, digital marketing, design, and IT training from one team in Nepal. See what each service includes and get a free written quote.";
  const ogImage = "/assets/hero/infobytes-hero-fallback.webp";

  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}/services` },
    robots: "index,follow",
    openGraph: {
      title,
      description,
      url: `${siteUrl}/services`,
      siteName: "Infobytes Nepal",
      images: [{ url: ogImage, alt: "Infobytes Nepal services" }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}


function ServiceCopy({ service }: { service: (typeof services)[number] }) {
  return (
    <article className="grid gap-x-16 gap-y-6 border-t border-deep-navy/15 py-12 md:py-16 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <h2 className="text-3xl leading-tight text-deep-navy md:text-4xl">{service.title}</h2>
        <p className="mt-4 max-w-md text-lg leading-8 text-dark-text/72">{service.subtitle}</p>
      </div>
      <div>
      <p className="text-lg leading-8 text-dark-text/76">{service.description}</p>
      <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {service.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 font-semibold text-deep-navy">
            <Check size={16} strokeWidth={2} className="shrink-0 text-primary-green" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
      <p className="mt-6 leading-8 text-dark-text/74">
        Read more:{" "}
        {service.links.map((link, index) => (
          <span key={link.href}>
            <Link
              href={link.href}
              className="focus-ring rounded font-semibold text-primary-blue underline decoration-primary-blue/30 underline-offset-4 transition hover:decoration-primary-blue"
            >
              {link.label}
            </Link>
            {index < service.links.length - 2 ? ", " : index === service.links.length - 2 ? ", and " : "."}
          </span>
        ))}
      </p>
      </div>
    </article>
  );
}

export default function ServicesPage() {
  const siteUrl = getCanonicalSiteUrl();
  const pageUrl = `${siteUrl}/services`;

  // The services page is the hub every cluster hangs off, so the structured
  // data mirrors that: one ItemList naming each pillar and pointing at the page
  // that owns it, rather than a single vague Service entity.
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Services", item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${pageUrl}#services`,
      name: "Services offered by Infobytes Nepal",
      itemListElement: clusters.map((cluster, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name: cluster.pillar.label,
          description: cluster.pillar.blurb,
          url: `${siteUrl}${cluster.pillar.href}`,
          areaServed: { "@type": "Country", name: "Nepal" },
          provider: { "@id": `${siteUrl}/#organization` },
        },
      })),
    },
  ];

  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="page-x bg-soft-blue pb-16 pt-32 md:pb-20 md:pt-40">
        <div className="mx-auto max-w-7xl">
          <h1 className="max-w-3xl text-4xl leading-tight text-deep-navy md:text-6xl">
            IT services in Nepal, all under one team<span className="accent-dot">.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-dark-text/76">
            Websites, custom software, SEO, marketing, design, and training. Six things most businesses in Nepal end up buying
            from six different vendors who blame each other when something breaks. We do all of it, so nobody has anyone to
            blame but us.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="focus-ring site-button inline-flex items-center justify-center px-6 py-3 font-semibold">
              Get a free quote
            </Link>
            <Link href="/website-cost-in-nepal" className="focus-ring site-button-light inline-flex items-center justify-center px-6 py-3 font-semibold">
              What affects the cost
            </Link>
          </div>
        </div>
      </section>

      {/* What every project includes, stated plainly. Buyers scan for this and
          answer engines quote it when asked how a Nepali IT company works. */}
      <section className="page-x bg-white pt-16 md:pt-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl text-deep-navy md:text-3xl">
            What comes with every project
          </h2>
          <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "A free first consultation",
                text: "The first conversation and the written quotation cost you nothing, and there is no obligation after it.",
              },
              {
                title: "A written scope and fixed price",
                text: "Deliverables, timeline, milestones, and payment terms agreed in writing before any work starts.",
              },
              {
                title: "You own everything",
                text: "The code, the design files, the domain, and the hosting accounts are yours, handed over at the end.",
              },
              {
                title: "Support after launch",
                text: "We stay reachable once you go live, when the real questions turn up during a busy morning.",
              },
            ].map((item) => (
              <div key={item.title} className="border-t border-deep-navy/15 pt-5">
                <h3 className="text-lg text-deep-navy">{item.title}</h3>
                <p className="mt-2 leading-7 text-dark-text/72">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services-experience" className="page-x bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          {services.map((service) => (
            <ServiceCopy key={service.number} service={service} />
          ))}
        </div>
      </section>

      <SiteDirectory className="page-x relative z-10 border-t border-primary-blue/10 bg-white py-16 md:py-20" />

      <ServiceInquiryModal />
    </main>
  );
}
