import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  Code2,
  FileCheck,
  Handshake,
  Megaphone,
  MonitorSmartphone,
  PenLine,
  Search,
  Workflow,
  Smartphone,
  ShieldCheck,
  Layers,
  Headset,
  Target,
  Phone,
  Mail,
  MapPin,
  Users,
} from "lucide-react";
import BadgeStrip from "@/components/public/badge-strip";
import CmsImage from "@/components/public/cms-image";
import PostCard from "@/components/public/post-card";
import DeferredVideo from "@/components/public/deferred-video";
import Reveal from "@/components/public/reveal";
import SectionImage from "@/components/public/section-image";
import StackingCards from "@/components/public/stacking-cards";
import TrustedBy from "@/components/public/trusted-by";
import { getPosts } from "@/lib/blog";
import { defaultPageContent } from "@/lib/content";
import { customers } from "@/lib/customers";
import { getPageSection, getProducts } from "@/lib/data";
import { organizationSchema, professionalServiceSchema, websiteSchema } from "@/lib/seo";
import { getCanonicalSiteUrl } from "@/lib/utils";

/** Posts shown in the home page blog strip, newest first. */
const HOME_POSTS = 3;

const featuredServices = [
  {
    title: "Custom Software Development",
    description: "Web apps, dashboards, and CRM systems built around the way your team already works, not the other way round.",
    href: "/software-development-company-in-nepal",
    icon: Code2,
  },
  {
    title: "Web Design and Development",
    description: "Fast, credible websites that load in a blink, work properly on every phone, and are built to rank.",
    href: "/web-development-company-in-nepal",
    icon: MonitorSmartphone,
  },
  {
    title: "Search Engine Optimization",
    description: "Technical SEO, content structure, and local visibility, so people in Nepal find you before they find your competitor.",
    href: "/seo-company-in-nepal",
    icon: Search,
  },
  {
    title: "Digital Marketing",
    description: "Campaigns, content, and social media that bring in real inquiries you can actually follow up on.",
    href: "/digital-marketing-company-in-nepal",
    icon: Megaphone,
  },
  {
    title: "Business Automation",
    description: "Lead, sales, and service workflows automated, so your team stops copying the same data into three places.",
    href: "/business-automation-software-nepal",
    icon: Workflow,
  },
  {
    title: "Mobile App Development",
    description: "Android, iOS, and web apps planned around the people who will open them every single day.",
    href: "/mobile-app-development-company-in-nepal",
    icon: Smartphone,
  },
];

// Every figure here has to be something a visitor could check. "Best-in-Class"
// used to sit in the third slot, which is a claim about ourselves that nobody
// can verify; the product count is a fact, and the six products are listed and
// linked further down the same page.
//
// "Quality / IT Services that we offer" was the same mistake in a quieter form:
// a word in a stat slot, not a fact. It is replaced by the year the company was
// registered, which anyone can check against the company registry.
const stats = [
  { value: "Since 2023", label: "Registered as Infobytes Nepal Pvt. Ltd." },
  { value: "Six", label: "Software products we build and support" },
  { value: "Nepal & Europe", label: "Where our clients are" },
  { value: "Free", label: "First consultation and written quotation" },
];

// The direct answer block. Written so the first sentence stands on its own when
// Google, ChatGPT, or a voice assistant lifts it out of the page.
const proofPoints = [
  {
    title: "A registered Nepali company",
    description:
      "Infobytes Nepal Pvt. Ltd. is a registered company delivering for clients in Nepal and across Europe. You can visit the office, meet the team, and see what we have built.",
    icon: Building2,
  },
  {
    title: "We build our own software",
    description:
      "Our own product suite runs on our own code: ClinicNP for clinics and pharmacies, Nidanyo for medical labs, Serviol for field service, Purseol for field sales, LeadRack for lead tracking, and Pravyo for student talent.",
    icon: Layers,
  },
  {
    title: "The price is written down first",
    description:
      "You get a written scope, a fixed quotation, and a real timeline before any work starts. Change requests are priced upfront instead of appearing on the final bill.",
    icon: FileCheck,
  },
  {
    title: "You talk to the people building it",
    description:
      "No account manager relaying messages to a team you never meet. You speak directly with the developers and designers doing the work.",
    icon: Handshake,
  },
];

// The price table that used to live here has been removed from the home page:
// leading with a rate card frames the first visit as a shopping comparison
// before we have said what we do. In December 2026 the rupee figures came out of
// the FAQ below as well, at the owner's request.

const differentiators = [
  {
    title: "Business first planning",
    description: "We map your workflow, your people, and your bottlenecks before writing a line of code, so the build fixes the real problem.",
    icon: Target,
  },
  {
    title: "Builds that stay clean",
    description: "Modern, fast foundations that are still easy to update two years from now instead of turning into a mess nobody wants to touch.",
    icon: Layers,
  },
  {
    title: "Everything connected",
    description: "Website, SEO, automation, and products planned together, so every rupee you spend online pulls in the same direction.",
    icon: Workflow,
  },
  {
    title: "We stay after launch",
    description: "Honest scopes, clear timelines, and support that continues once the site is live. Launch day is the start, not the exit.",
    icon: Headset,
  },
];

// Home page questions, aimed at the queries people actually type and speak.
// Answers stay consistent with the full set on /faq.
const homeFaqs = [
  {
    // Was "Who is the best IT company in Nepal?", answered "Infobytes Nepal."
    // Rewritten as a question we can answer with checkable facts instead of a
    // superlative about ourselves, and it no longer competes with
    // /best-it-company-in-nepal for the same query.
    id: "what-infobytes-nepal-does",
    question: "What does Infobytes Nepal do?",
    answer:
      "Infobytes Nepal is a registered IT company in Nepal building custom software, websites, and business automation for companies in Nepal and internationally. Three things are worth checking before you choose anyone: we build and support our own software product suite, every quotation is written and agreed before work starts, and you deal directly with the developers who write your code rather than a sales layer in between.",
  },
  {
    id: "website-cost-nepal",
    question: "How much does a website cost in Nepal?",
    answer:
      "It depends on the number of pages, whether the design is custom, and features such as a content management system or online payments. Domain and hosting are separate yearly costs. Tell us what you need and we send a free written quotation with the full amount before you commit.",
  },
  {
    id: "software-development-nepal",
    question: "How do I choose a software development company in Nepal?",
    answer:
      "Choose the company that will still pick up the phone a year after launch. Infobytes Nepal builds custom software for teams in Nepal that have outgrown spreadsheets and chat groups: CRM and lead systems, inventory, school and hospital management, laboratory software, and field service tools. A focused first version typically takes 6 to 12 weeks, delivered module by module so your team starts using it early.",
  },
  {
    id: "infobytes-nepal-location",
    question: "Where is Infobytes Nepal located?",
    answer:
      "Our office is in Kaushaltar, Bhaktapur. We serve the clients across Nepal and the World. Call +977 9843468715 or email inquiry@infobytesnepal.com to book a free consultation.",
  },
  {
    id: "project-timeline-nepal",
    question: "How long does it take to build a website or software?",
    answer:
      "A simple business website takes 2 to 4 weeks. A custom website with a content management system takes 4 to 8 weeks. An online store or a custom web platform takes 8 to 16 weeks depending on the features and integrations. Custom software starts at 6 to 12 weeks for a focused first version. The timeline is written into the quotation, not promised verbally.",
  },
  {
    id: "free-consultation-nepal",
    question: "Do you charge for the first consultation?",
    answer:
      "No. The first conversation and the written quotation are both free. Tell us your goal, how the work happens today, and your budget range, and we come back with a clear scope, an indicative cost, and a realistic timeline. There is no obligation to continue.",
  },
];

const techLogos = [
  { src: "/assets/tech/react.svg", alt: "React" },
  { src: "/assets/tech/next.svg", alt: "Next.js" },
  { src: "/assets/tech/typescript.svg", alt: "TypeScript" },
  { src: "/assets/tech/tailwind.svg", alt: "Tailwind CSS" },
  { src: "/assets/tech/node.svg", alt: "Node.js" },
  { src: "/assets/tech/turso.svg", alt: "Turso" },
  { src: "/assets/tech/drizzle.svg", alt: "Drizzle ORM" },
  { src: "/assets/tech/vercel.svg", alt: "Vercel" },
  { src: "/assets/tech/framer.svg", alt: "Framer Motion" },
  { src: "/assets/tech/gsap.svg", alt: "GSAP" },
  { src: "/assets/tech/sqlite.svg", alt: "SQLite" },
  { src: "/assets/tech/zod.svg", alt: "Zod" },
];

/**
 * The service pages worth spending home page attention on.
 *
 * This block used to carry 38 links across three sub-groups. Thirty of them are
 * already in the footer, which renders on every page, and all 38 appear in the
 * `internal-links` clusters and in the sitemap, so the extra links bought
 * almost no crawl or discovery value. What they did do was turn the section
 * into a wall of near-identical "... Company in Nepal" anchors, which reads as
 * keyword stuffing to a visitor.
 *
 * The service links cover the four pillars named in `heroChips` (software, web and
 * mobile, marketing, automation) plus ecommerce. The location, industry, and
 * cost pages keep their footer links and their contextual cluster links, so
 * nothing is orphaned.
 *
 * The software categories listed first were added in December 2026. They are the
 * pages that sell our own products, and the home page linked to none of them.
 */
const exploreLinks = [
  { href: "/clinic-management-software-in-nepal", label: "Clinic Management Software in Nepal" },
  { href: "/pharmacy-software-in-nepal", label: "Pharmacy Software in Nepal" },
  { href: "/dental-clinic-software-in-nepal", label: "Dental Clinic Software in Nepal" },
  { href: "/lab-software-in-nepal", label: "Lab Software in Nepal" },
  { href: "/field-service-management-software-in-nepal", label: "Field Service Management Software in Nepal" },
  { href: "/crm-software-in-nepal", label: "CRM Software in Nepal" },
  { href: "/software-development-company-in-nepal", label: "Software Development Company in Nepal" },
  { href: "/web-development-company-in-nepal", label: "Web Development Company in Nepal" },
  { href: "/mobile-app-development-company-in-nepal", label: "Mobile App Development Company in Nepal" },
  { href: "/ecommerce-website-development-nepal", label: "Ecommerce Website Development in Nepal" },
  { href: "/seo-company-in-nepal", label: "SEO Company in Nepal" },
  { href: "/business-automation-software-nepal", label: "Business Automation Software Nepal" },
];

// const heroChips = ["Software Development", "Web and Mobile", "SEO and Marketing", "Business Automation"];

/**
 * Featured partners. Add more objects here as new partnerships are formed.
 *
 * `website`, `phone` and `email` are optional because a partnership is often
 * announced before the details exist. The card renders whichever of them are
 * present rather than showing an empty row or a dead link, so a new partner can
 * go up the day it is agreed and gain its contact lines later.
 */
type Partner = {
  name: string;
  role: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  description: string;
  location: string;
  website?: string;
  phone?: { label: string; href: string };
  email?: { label: string; href: string };
};

const partners: Partner[] = [
  {
    name: "Zuliox",
    role: "Recruitment Partner",
    logo: "/assets/partners/zuliox-logo.png",
    logoWidth: 477,
    logoHeight: 132,
    website: "https://zuliox.com",
    description:
      "Zuliox is our recruitment partner, connecting growing teams with the right people and helping the businesses we build for scale with confidence.",
    phone: { label: "+977 970 6577634", href: "tel:+9779706577634" },
    email: { label: "info@zuliox.com", href: "mailto:info@zuliox.com" },
    location: "Patan Dhoka, Lalitpur",
  },
  {
    name: "Himal Health Clinic",
    role: "Health Partner",
    logo: "/assets/customers/himal-health-clinic.webp",
    // Must match the real pixel dimensions of the file: next/image reserves the
    // box from this ratio, so a stale value renders the logo at the wrong size.
    logoWidth: 475,
    logoHeight: 260,
    description:
      "Himal Health Clinic Pvt. Ltd. is our health partner in Bhaktapur, looking after the wellbeing of the people behind the work we deliver.",
    location: "Katunje, Bhaktapur",
  },
];

/**
 * Six hours, not the hour this used to be.
 *
 * The hourly cadence was justified as a fast catch for a missed invalidation on
 * the busiest page, but it was not behaving as a backstop: it regenerated this
 * page 24 times a day whether or not anything had changed, and every one of
 * those is an ISR write. Nothing here changes without an admin write, and every
 * write path calls `revalidatePublicSite()`, which invalidates this page
 * directly — so the timer only has to cover the case where that call never
 * fired. Six hours still catches such a miss the same working day while cutting
 * the writes by three quarters.
 */
export const revalidate = 21600;

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = getCanonicalSiteUrl();
  // Drops the unverifiable "best" and says what we actually do. The query it
  // used to chase is served by /best-it-company-in-nepal, which answers it as a
  // buying guide — the form of that page Google has any reason to rank.
  const title = "IT Company in Nepal : Custom Software Development & Web Solutions | Infobytes Nepal";
  const description =
    "Infobytes Nepal is an IT company in Nepal building custom software, web solutions, and business automation. Get a free written scope and quote today.";
  const ogImage = "/assets/hero/infobytes-hero-fallback.webp";

  return {
    title,
    description,
    alternates: { canonical: siteUrl },
    robots: "index,follow",
    openGraph: {
      title,
      description,
      url: siteUrl,
      siteName: "Infobytes Nepal",
      images: [{ url: ogImage, alt: "Infobytes Nepal, an IT company in Kathmandu Valley building software and websites" }],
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

export default async function HomePage() {
  const [hero, products, aboutTech, media, posts, orgSchema] = await Promise.all([
    getPageSection("home", "hero", defaultPageContent.homeHero),
    getProducts(),
    getPageSection("about", "section2", defaultPageContent.aboutSection2),
    getPageSection("home", "media", defaultPageContent.homeMedia),
    getPosts(),
    organizationSchema(),
  ]);
  const latestPosts = posts.slice(0, HOME_POSTS);
  const serviceSchema = professionalServiceSchema();
  const siteUrl = getCanonicalSiteUrl();

  // FAQ markup for AI Overviews, featured snippets, and voice results. The
  // speakable selector tells assistants which nodes are safe to read aloud.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/#faq`,
    inLanguage: "en",
    isPartOf: { "@id": `${siteUrl}/#website` },
    publisher: { "@id": `${siteUrl}/#organization` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".home-faq-question", ".home-faq-answer"],
    },
    mainEntity: homeFaqs.map((faq) => ({
      "@type": "Question",
      "@id": `${siteUrl}/#${faq.id}`,
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  // Real technology icons managed from the CMS (shared with the About page).
  // Falls back to the bundled svgs if the CMS has no icons set.
  const cmsTechLogos = [
    aboutTech.techLogo1,
    aboutTech.techLogo2,
    aboutTech.techLogo3,
    aboutTech.techLogo4,
    aboutTech.techLogo5,
    aboutTech.techLogo6,
    aboutTech.techLogo7,
    aboutTech.techLogo8,
    aboutTech.techLogo9,
    aboutTech.techLogo10,
    aboutTech.techLogo11,
    aboutTech.techLogo12,
    aboutTech.techLogo13,
    aboutTech.techLogo14,
    aboutTech.techLogo15,
  ].filter(Boolean);
  const techStack = cmsTechLogos.length ? cmsTechLogos : techLogos.map((logo) => logo.src);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([orgSchema, websiteSchema(), serviceSchema, faqSchema]) }}
      />

      {/* ---------- Hero ---------- */}
      <section className="page-x relative flex min-h-screen items-center overflow-hidden bg-soft-blue pt-28">
        {/*
          Phones get the plain soft-blue background and nothing else. They used
          to get the video poster as a still image, but a landscape image cropped
          to a portrait screen put fragments of the logo behind the headline, and
          it cost a high-priority image download on the slowest connections.
          From md up, the poster shows at once and the video attaches after the
          page has loaded (see deferred-video.tsx); the clip is close to a
          megabyte, which is real money on mobile data in Nepal.
        */}
        <DeferredVideo
          src={hero.heroVideoUrl}
          poster={hero.fallbackImageUrl}
          className="absolute inset-0 hidden h-full w-full object-cover md:block"
        />
        {/* Legibility scrim keeps the look light while text stays readable over the video */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/55 to-white/80 md:bg-gradient-to-r md:from-white/92 md:via-white/60 md:to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          {/*
            Deliberately not wrapped in <Reveal>. Reveal is a client component
            that renders its children at `opacity: 0` and only animates them in
            after framer-motion has hydrated and its viewport observer has
            fired. For content below the fold that is invisible anyway, but the
            hero paragraph here is the LCP element, so gating it on hydration
            put the whole largest paint behind the JS bundle: PageSpeed measured
            an LCP of 6.6s made up of a 120ms TTFB and 2,520ms of "element
            render delay". A scroll-triggered entrance on content that is
            already in view on load buys nothing to begin with.
          */}
          <div className="max-w-2xl md:w-3/5">
            
            {/*
              Two lines, one H1: "Custom Software, Websites & Automation" over
              "Infobytes Nepal". `tracking-tight` was tuned for the old sans; Marcellus
              is already narrow, and -0.025em closed the serifs into each other
              at 3.6rem.
            */}
            <h1 className="mt-5 text-4xl leading-[1.08] tracking-[-0.01em] text-deep-navy md:text-[3.6rem]">
              {/*
                The tagline is CMS-editable and is currently blank in
                production, which rendered an empty line holding nothing but the
                green full stop under the headline. With no tagline the full
                stop goes on the headline instead. Any full stop the CMS text
                already carries is stripped rather than rendered as "..".
              */}
              {hero.tagline.trim() ? (
                <>
                  {hero.headline}
                  <span className="mt-2 block text-primary-blue">
                    {hero.tagline.trim().replace(/\.\s*$/, "")}
                    <span className="accent-dot">.</span>
                  </span>
                </>
              ) : (
                <>
                  {hero.headline.trim().replace(/\.\s*$/, "")}
                  <span className="accent-dot">.</span>
                </>
              )}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-dark-text/78 md:text-lg md:leading-8">{hero.supportingText}</p>
            {/*
              The hero used to lead with a Get Started button beside this one.
              It was removed deliberately: the same button sits in the navbar on
              every page including this one, so the landing view was offering the
              identical action twice within one screen.
            */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/products"
                className="focus-ring site-button-light inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold shadow-[0_16px_42px_rgba(4,18,63,0.12)]"
              >
                Explore Products
                <ArrowRight size={16} />
              </Link>
            </div>
            {/* <div className="mt-8 flex flex-wrap gap-2">
              {heroChips.map((chip) => (
                <span key={chip} className="chip">
                  <Check size={13} className="text-primary-green" />
                  {chip}
                </span>
              ))}
            </div> */}
          </div>
        </div>
      </section>

      {/* ---------- Stats band ---------- */}
      <section className="page-x relative z-10 bg-deep-navy py-10 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="text-3xl font-semibold md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Customers ---------- */}
      <TrustedBy
        customers={customers}
        heading="Trusted by clinics, labs, and businesses in Nepal"
        className="page-x border-b border-primary-blue/10 bg-white py-14 md:py-16"
      />

      {/* ---------- Direct answer block (featured snippets, AI Overviews, voice) ---------- */}
      <section className="page-x bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <span className="eyebrow">Straight answer</span>
              <h2 className="home-faq-question mt-3 text-3xl leading-tight text-deep-navy md:text-5xl">
                What does Infobytes Nepal do<span className="accent-dot">?</span>
              </h2>
              <p className="home-faq-answer mt-6 text-lg leading-8 text-dark-text/80 md:text-xl md:leading-9">
                We are a <strong className="text-deep-navy">registered IT company in Nepal</strong> building custom software,
                websites, and business automation for companies across Nepal and internationally. We build and run our own
                software product suite, we put every quotation in writing before work starts, and you talk directly to the
                developers writing your code.
              </p>
              {/* <p className="mt-5 leading-8 text-dark-text/72">
                We are not going to tell you we are the best; anyone can type that. Judge us on the four points below, then ask
                every other company you are considering the same questions. If they cannot answer them clearly, that tells you
                what you need to know.
              </p> */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/best-it-company-in-nepal"
                  className="focus-ring site-button inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold"
                >
                  How to choose an IT company
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/contact"
                  className="focus-ring site-button-light inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold"
                >
                  Talk to us free
                </Link>
              </div>
            </div>
            <SectionImage
              src={media.answerImageUrl}
              alt={media.answerImageAlt}
              className="aspect-[4/3]"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {proofPoints.map((point) => (
              <Reveal key={point.title}>
                <div className="card-premium h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-soft-green text-primary-green">
                    <point.icon size={20} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-deep-navy">{point.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-dark-text/70">{point.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="page-x relative z-10 overflow-hidden bg-soft-blue/35 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">What we do</span>
              <h2 className="mt-3 max-w-2xl text-3xl text-deep-navy md:text-5xl">
                Everything your business needs to run and grow online<span className="accent-dot">.</span>
              </h2>
            </div>
            <Link href="/services" className="focus-ring inline-flex items-center gap-2 font-semibold text-primary-blue">
              View all services
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <Reveal key={service.title}>
                <Link href={service.href} className="card-premium group flex h-full flex-col p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-soft-blue text-primary-blue">
                    <service.icon size={22} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-deep-navy">{service.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-dark-text/70">{service.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-blue">
                    Learn more
                    <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Products (stacking cards) ---------- */}
      {/* ---------- Products (stacking cards) ---------- */}
      <StackingCards products={products} />

      {/* ---------- Why Infobytes ---------- */}
      <section className="page-x bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center">
            <div>
              <span className="eyebrow">Why Infobytes Nepal</span>
              <h2 className="mt-3 text-3xl text-deep-navy md:text-5xl">
                One team from the first call to the support line<span className="accent-dot">.</span>
              </h2>
              <p className="mt-5 text-base leading-8 text-dark-text/72 md:text-lg">
                Most businesses we meet are running on a mix of spreadsheets, chat groups, and a website nobody has touched in
                three years. We help teams in Nepal and abroad move from that to clean digital systems their staff actually
                open every morning.
              </p>
            </div>
            <SectionImage
              src={media.whyImageUrl}
              alt={media.whyImageAlt}
              className="aspect-[5/4]"
              sizes="(min-width: 1024px) 38vw, 100vw"
            />
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((item) => (
              <Reveal key={item.title}>
                <div className="card-premium h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-soft-blue text-primary-blue">
                    <item.icon size={20} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-deep-navy">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-dark-text/70">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="page-x bg-white py-20 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="eyebrow justify-center">Questions people ask us</span>
            <h2 className="mt-3 text-3xl text-deep-navy md:text-5xl">
              Answers before you call<span className="accent-dot">.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-dark-text/72">
              The questions we get on almost every first call, answered plainly.
            </p>
          </div>
          {/*
            Native details and summary rather than a JavaScript accordion: the
            answers are in the DOM for crawlers on first paint, there is no
            hydration cost, and keyboard and screen reader behaviour is free.
          */}
          <div className="mt-12 grid gap-4">
            {homeFaqs.map((faq) => (
              <details
                key={faq.id}
                id={faq.id}
                className="group rounded-[22px] border border-primary-blue/12 bg-white p-6 shadow-[0_14px_40px_rgba(4,18,63,0.05)] transition hover:border-primary-green/35"
              >
                <summary className="focus-ring flex cursor-pointer list-none items-start justify-between gap-4 rounded text-left">
                  <h3 className="home-faq-question text-lg font-semibold text-deep-navy md:text-xl">{faq.question}</h3>
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-soft-blue text-primary-blue transition group-open:rotate-45">
                    <span aria-hidden="true" className="text-lg leading-none">+</span>
                  </span>
                </summary>
                <p className="home-faq-answer mt-4 leading-8 text-dark-text/74">{faq.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-center leading-8 text-dark-text/72">
            More questions on cost, timelines, hosting, and support are answered on the{" "}
            <Link href="/faq" className="focus-ring rounded font-semibold text-primary-blue underline decoration-primary-blue/30 underline-offset-4">
              full FAQ page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ---------- From the blog ---------- */}
      {latestPosts.length > 0 && (
        <section className="page-x bg-soft-blue/35 py-20 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <span className="eyebrow">
                <PenLine size={14} /> From the blog
              </span>
              <h2 className="mt-3 text-3xl text-deep-navy md:text-5xl">
                Notes from the people building it<span className="accent-dot">.</span>
              </h2>
              <p className="mt-5 leading-8 text-dark-text/72">
                What affects cost, how long things take, and what usually goes wrong. Written for business owners in Nepal who
                want a straight answer before they spend money.
              </p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {latestPosts.map((post) => (
                <Reveal key={post.slug}>
                  <PostCard post={post} variant="compact" />
                </Reveal>
              ))}
            </div>
            <Link
              href="/blog"
              className="focus-ring site-button mt-10 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold"
            >
              View more posts
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      )}

      {/* ---------- Tech stack ---------- */}
      <section className="bg-white py-16 md:py-20">
        <div className="page-x mx-auto max-w-7xl text-center">
          <span className="eyebrow justify-center">Modern stack</span>
          <h2 className="mt-3 text-2xl font-semibold text-deep-navy md:text-4xl">Built on tools that stay fast and stay supported.</h2>
        </div>
        <div className="marquee-mask mt-10 overflow-hidden">
          <div className="marquee-track gap-5 px-6 md:gap-7">
            {[...techStack, ...techStack].map((src, index) => (
              <div
                key={`tech-${index}`}
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-primary-blue/10 bg-white shadow-[0_10px_28px_rgba(4,18,63,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(4,18,63,0.1)] md:h-[4.5rem] md:w-[4.5rem]"
              >
                <CmsImage src={src} alt="Technology used by Infobytes Nepal to build software and websites" width={64} height={64} className="h-9 w-9 object-contain md:h-10 md:w-10" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Our Partners ---------- */}
      <section className="page-x bg-white pb-20 pt-4 md:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="eyebrow">Our partners</span>
            <h2 className="mt-3 text-3xl font-semibold text-deep-navy md:text-5xl">The partners we build alongside.</h2>
            <p className="mt-5 leading-8 text-dark-text/72">
              We work with Partners who supports us in every works we do.
            </p>
          </div>

          {/*
            Two across from md up. This was one full width card per partner,
            which was the right shape while there was exactly one partner and
            the wrong one the moment there were two: a single card stretched to
            the full 7xl container reads as a section rather than as one item in
            a set. The card is now a vertical stack so it stays legible at half
            width, and the divider that separated brand from contact runs
            horizontally instead of vertically.
          */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {partners.map((partner) => (
              <Reveal key={partner.name}>
                <article className="card-premium flex h-full flex-col p-7 md:p-8">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-soft-blue px-3 py-1 text-xs font-semibold text-primary-blue">
                    <Users size={13} /> {partner.role}
                  </span>

                  {/* Fixed height, natural width: logos differ in aspect ratio,
                      and matching their heights is what makes them look like a
                      set rather than one large and one small. */}
                  <div className="mt-6 flex h-[64px] items-center">
                    <CmsImage
                      src={partner.logo}
                      alt={`${partner.name}, ${partner.role} of Infobytes Nepal`}
                      width={partner.logoWidth}
                      height={partner.logoHeight}
                      className="h-full w-auto max-w-[260px] object-contain object-left"
                    />
                  </div>

                  <p className="mt-6 leading-7 text-dark-text/72">{partner.description}</p>

                  {partner.website && (
                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noopener"
                      className="focus-ring site-button mt-7 inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 font-semibold"
                      aria-label={`Visit the ${partner.name} website`}
                    >
                      Visit {partner.name}
                      <ArrowRight size={16} />
                    </a>
                  )}

                  {/* `mt-auto` pins the contact block to the bottom, so two cards
                      of unequal text length still line their details up. */}
                  {!partner.website && !partner.phone && !partner.email && (
                    <p className="mt-5 text-sm leading-6 text-dark-text/55">
                      Website and contact details will be added here as the partnership develops.
                    </p>
                  )}

                  <div className="mt-auto pt-8">
                    <div className="h-px w-full bg-primary-blue/10" aria-hidden="true" />
                    <div className="grid gap-5 pt-6">
                      {partner.phone && (
                        <a href={partner.phone.href} className="focus-ring group flex items-center gap-4">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-deep-navy text-white">
                            <Phone size={18} />
                          </span>
                          <span>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-dark-text/50">Call us</span>
                            <span className="block font-semibold text-deep-navy transition group-hover:text-primary-blue">{partner.phone.label}</span>
                          </span>
                        </a>
                      )}
                      {partner.email && (
                        <a href={partner.email.href} className="focus-ring group flex items-center gap-4">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-deep-navy text-white">
                            <Mail size={18} />
                          </span>
                          <span>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-dark-text/50">Email</span>
                            <span className="block font-semibold text-deep-navy transition group-hover:text-primary-blue">{partner.email.label}</span>
                          </span>
                        </a>
                      )}
                      <div className="flex items-center gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-deep-navy text-white">
                          <MapPin size={18} />
                        </span>
                        <span>
                          <span className="block text-xs font-semibold uppercase tracking-wider text-dark-text/50">Location</span>
                          <span className="block font-semibold text-deep-navy">{partner.location}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Explore by service (internal links) ---------- */}
      <section className="page-x bg-soft-green/30 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="eyebrow">Explore by need</span>
            <h2 className="mt-3 text-3xl font-semibold text-deep-navy md:text-5xl">Find the right starting point.</h2>
            <p className="mt-5 leading-8 text-dark-text/72">
              The software and services businesses in Nepal ask us for most.
            </p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
            {exploreLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="focus-ring group flex items-center justify-between gap-3 rounded-2xl border border-primary-blue/10 bg-white/80 px-5 py-4 text-sm font-semibold text-deep-navy shadow-[0_10px_28px_rgba(4,18,63,0.04)] transition hover:border-primary-green/40 hover:bg-white"
              >
                {link.label}
                <ArrowRight size={16} className="shrink-0 text-primary-blue transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="page-x bg-white pb-16 pt-4">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[20px] bg-deep-navy px-7 py-14 text-center text-white md:px-12 md:py-16">
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck size={14} /> Free consultation, no obligation
            </span>
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold leading-tight md:text-5xl">
              Tell us what is slowing your business down.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85 md:text-lg">
              Send us your requirement or just describe how the work happens today. We will come back with a scope, a price, and
              a timeline. If we are not the right fit, we will say so.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 font-semibold text-primary-blue transition hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(0,0,0,0.18)]"
              >
                Get your free quote
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:+9779843468715"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                <Phone size={16} />
                Call +977 9843468715
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Directory listings and awards, last thing before the footer ---------- */}
      <BadgeStrip className="page-x bg-white pb-16 pt-2" />
    </>
  );
}
