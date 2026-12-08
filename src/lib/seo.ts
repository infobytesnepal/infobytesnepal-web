import type { Metadata } from "next";
import { getSettings } from "./data";
import { team } from "./team";
import { getCanonicalSiteUrl } from "./utils";

function toCanonicalUrl(value: string) {
  const siteUrl = getCanonicalSiteUrl();
  try {
    const url = new URL(value, siteUrl);
    if (url.hostname === "infobytesnepal.com") {
      url.hostname = "www.infobytesnepal.com";
    }
    return url.toString().replace(/\/$/, "");
  } catch {
    return siteUrl;
  }
}

function toAbsoluteUrl(value?: string | null) {
  if (!value || value.startsWith("data:")) return undefined;
  return toCanonicalUrl(value);
}

export function basicPageMetadata({
  route,
  title,
  description,
  ogTitle,
  ogDescription,
  ogImage = "/assets/hero/infobytes-hero-fallback.webp",
  ogImageAlt = "Infobytes Nepal",
  robots = "index,follow",
}: {
  route: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogImageAlt?: string;
  robots?: string;
}): Metadata {
  const siteUrl = getCanonicalSiteUrl();
  const canonical = toCanonicalUrl(`${siteUrl}${route === "/" ? "" : route}`);
  const resolvedOgTitle = ogTitle || title;
  const resolvedOgDescription = ogDescription || description;

  return {
    title,
    description,
    alternates: { canonical },
    robots,
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url: canonical,
      siteName: "Infobytes Nepal",
      images: [{ url: ogImage, alt: ogImageAlt }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [ogImage],
    },
  };
}

export async function organizationSchema() {
  const settings = await getSettings();
  const siteUrl = getCanonicalSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: settings.companyName,
    legalName: "Infobytes Nepal Pvt. Ltd.",
    alternateName: ["Infobytes", "Infobytes Nepal Pvt. Ltd."],
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: toAbsoluteUrl(settings.logoUrl),
      width: 230,
      height: 70,
    },
    image: toAbsoluteUrl(settings.defaultOgImage),
    slogan: settings.tagline,
    description:
      "Infobytes Nepal is an IT company delivering custom software development, web development, SEO, digital marketing, and business automation for clients in Nepal and internationally. It also makes and supports its own software: ClinicNP (clinic, dental, and pharmacy management), Nidanyo (laboratory management), Serviol (field service management), Purseol (field sales management), LeadRack (lead management), and Pravyo (student talent platform).",
    email: settings.contactEmail || "inquiry@infobytesnepal.com",
    telephone: "+977-9843468715",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kaushaltar",
      addressLocality: "Bhaktapur",
      addressRegion: "Bagmati",
      addressCountry: "NP",
    },
    // Nepal stays first because that is the primary search market, but the
    // company delivers internationally and the entity data should say so.
    areaServed: [
      { "@type": "Country", name: "Nepal" },
      { "@type": "Place", name: "Europe" },
      { "@type": "Place", name: "Worldwide" },
    ],
    /**
     * Every official profile, and only official profiles.
     *
     * `sameAs` is how a search engine and an answer engine decide that the
     * Facebook page, the LinkedIn company, the YouTube channel and this site
     * are one organisation rather than four things with similar names. Listing
     * four more profiles than before is the cheapest entity-resolution win
     * available, and it is exactly what a branded query has to resolve against.
     *
     * Keep this in step with `socialLinks` in `components/public/footer.tsx`;
     * the two lists are the same fact stated twice. Never add a profile that
     * has not been confirmed to exist — an incorrect entry asks the engine to
     * merge this brand with an account that is not ours, which is harder to
     * undo than it is to avoid.
     *
     * Two entries have a history worth knowing before editing them. The
     * YouTube handle is the `-pvt-ltd` one because the shorter
     * youtube.com/@infobytesnepal is a separate, empty channel; listing the
     * dormant duplicate would point the entity graph at the wrong one. The
     * TikTok URL needs its "@" — the bare path redirects to tiktok.com/404 —
     * and it is the one profile here that could not be confirmed by request.
     * See the fuller note beside `socialLinks` in the footer.
     */
    sameAs: [
      "https://www.facebook.com/infobytesnepal",
      "https://www.instagram.com/infobytesnepal/",
      "https://www.linkedin.com/company/infobytes-nepal-pvt-ltd",
      "https://x.com/infobytesnepal",
      "https://www.youtube.com/@infobytesnepal-pvt-ltd",
      "https://www.tiktok.com/@infobytesnepal",
    ],
    contactPoint: ["+977-9843468715", "+977-1-5930715"].map((telephone) => ({
      "@type": "ContactPoint",
      contactType: "customer service",
      email: settings.contactEmail || "inquiry@infobytesnepal.com",
      telephone,
      areaServed: ["NP", "Worldwide"],
      availableLanguage: ["en", "ne"],
    })),
    // Wire the people into the Organization entity graph so search engines
    // associate each person with Infobytes Nepal (strengthens name searches).
    founder: [
      {
        "@type": "Person",
        "@id": `${siteUrl}/about#shiwam-paudel`,
        name: "Shiwam Paudel",
        jobTitle: "Founder & CEO",
        url: `${siteUrl}/about`,
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/about#rajesh-pandey`,
        name: "Rajesh Pandey",
        jobTitle: "Co-Founder",
        url: `${siteUrl}/about`,
      },
    ],
    employee: team.map((member) => ({
      "@type": "Person",
      "@id": `${siteUrl}/team/${member.slug}#person`,
      name: member.name,
      jobTitle: member.role,
      url: `${siteUrl}/team/${member.slug}`,
    })),
  };
}

export function websiteSchema() {
  const siteUrl = getCanonicalSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Infobytes Nepal",
    alternateName: "Infobytes",
    url: siteUrl,
    inLanguage: "en",
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function professionalServiceSchema() {
  const siteUrl = getCanonicalSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Infobytes Nepal",
    legalName: "Infobytes Nepal Pvt. Ltd.",
    url: siteUrl,
    image: `${siteUrl}/assets/hero/infobytes-hero-fallback.webp`,
    email: "inquiry@infobytesnepal.com",
    telephone: "+977-9843468715",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kaushaltar",
      addressLocality: "Bhaktapur",
      addressRegion: "Bagmati",
      addressCountry: "NP",
    },
    areaServed: [
      { "@type": "Country", name: "Nepal" },
      { "@type": "Place", name: "Europe" },
    ],
    serviceType: [
      "Software Development",
      "Web Design & Development",
      "SEO",
      "Digital Marketing",
      "Social Media Marketing",
      "Business Automation",
      "CRM and ERP-style systems",
      "Laboratory Information Management Systems",
      "Hospital and Clinic Management Software",
      "Website Maintenance and Support",
      "IT Training",
    ],
  };
}
