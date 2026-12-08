import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Breadcrumbs, { breadcrumbSchema } from "@/components/public/breadcrumbs";
import InternalLinkHub from "@/components/public/internal-links";
import { anchorFor, getBreadcrumbs, getCluster, getLinkNode, priorityPaths } from "@/lib/internal-links";
import GetStartedButton from "@/components/public/get-started-button";
import { LandingGuides, WebDesignAcrossNepal } from "@/components/public/landing-extras";
import { ProductAtAGlance, ProductScreens } from "@/components/public/product-showcase";
import TrustedBy from "@/components/public/trusted-by";
import { company } from "@/lib/company";
import { healthCustomers } from "@/lib/customers";
import { getProductAnswer } from "@/lib/product-showcase";
import { getLandingCity, getLandingProduct, type SeoLandingPage as SeoLandingPageData } from "@/lib/seo-landing-pages";
import { getCanonicalSiteUrl } from "@/lib/utils";

function buildSchemas(page: SeoLandingPageData, crumbs: ReturnType<typeof getBreadcrumbs>) {
  const siteUrl = getCanonicalSiteUrl();
  const pageUrl = `${siteUrl}${page.path}`;
  const city = getLandingCity(page.path);
  const product = getLandingProduct(page.path);
  const screens = getProductAnswer(page.path)?.screens ?? [];
  return [
    breadcrumbSchema(crumbs),
    /*
      Ties a category page ("clinic management software in Nepal") to the product
      it is about, using the same @id the product page publishes. Without it the
      two pages read as describing unrelated things.
    */
    ...(product
      ? [
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${pageUrl}#webpage`,
            url: pageUrl,
            name: page.heroTitle,
            description: page.metaDescription,
            inLanguage: "en",
            isPartOf: { "@id": `${siteUrl}/#website` },
            publisher: { "@id": `${siteUrl}/#organization` },
            about: {
              "@type": "SoftwareApplication",
              "@id": `${siteUrl}/products/${product.slug}#software`,
              name: product.name,
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web, Android, iOS",
              url: `${siteUrl}/products/${product.slug}`,
            },
            ...(screens.length ? { image: screens.map((screen) => `${siteUrl}${screen.src}`) } : {}),
          },
        ]
      : []),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: page.heroTitle,
      serviceType: page.keyword,
      description: page.metaDescription,
      areaServed: city
        ? { "@type": "City", name: city, containedInPlace: { "@type": "Country", name: "Nepal" } }
        : { "@type": "Country", name: "Nepal" },
      provider: {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Infobytes Nepal",
        url: siteUrl,
        email: "inquiry@infobytesnepal.com",
        telephone: "+977-9843468715",
      },
      url: pageUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];
}

/**
 * Two or three contextual links placed inside the article body, just after the
 * overview. In-content links sit higher in the page and read as editorial
 * rather than as a navigation block, which is why they are kept separate from
 * the hub section at the bottom.
 */
function contextualLinksFor(path: string) {
  const cluster = getCluster(path);
  const candidates = [
    ...(cluster && cluster.pillar.href !== path ? [cluster.pillar.href] : []),
    ...(cluster?.bridges ?? []),
    ...priorityPaths,
  ];

  const seen = new Set<string>([path]);
  const picked: Array<{ href: string; anchor: string }> = [];

  for (const href of candidates) {
    if (seen.has(href)) continue;
    const target = getLinkNode(href);
    if (!target) continue;
    seen.add(href);
    picked.push({ href, anchor: anchorFor(path, target) });
    if (picked.length === 3) break;
  }

  return picked;
}

export default function SeoLandingPage({ page }: { page: SeoLandingPageData }) {
  const crumbs = getBreadcrumbs(page.path, page.heroTitle);
  const schemas = buildSchemas(page, crumbs);
  const contextual = contextualLinksFor(page.path);
  const product = getLandingProduct(page.path);
  const answer = getProductAnswer(page.path);
  const isHealthcare = product?.slug === "clinicnp" || product?.slug === "nidanyo";
  const phoneHref = `tel:${company.phone.replace(/[^+\d]/g, "")}`;
  const demoMaterial =
    product?.slug === "clinicnp"
      ? "services and rates"
      : product?.slug === "nidanyo"
        ? "test menu and rates"
        : "job types and contracts";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />
      <main className="bg-white">
        <section className="page-x brand-radial bg-white pb-16 pt-32 md:pb-20 md:pt-36">
          <div className="mx-auto max-w-7xl">
            <Breadcrumbs crumbs={crumbs} />
            <div className="max-w-4xl">
              <p className="text-sm font-semibold uppercase text-primary-blue">
                {product ? `${product.name} by Infobytes Nepal` : "Infobytes Nepal Services"}
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight text-deep-navy md:text-6xl">{page.heroTitle}</h1>
              {/* The direct answer first, where there is one: see lib/product-showcase.ts. */}
              {answer ? (
                <>
                  <p className="mt-6 max-w-3xl text-lg font-medium leading-8 text-deep-navy">{answer.answer}</p>
                  <p className="mt-4 max-w-3xl leading-7 text-dark-text/72">{page.heroIntro}</p>
                </>
              ) : (
                <p className="mt-6 max-w-3xl text-lg leading-8 text-dark-text/76">{page.heroIntro}</p>
              )}
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                {product ? (
                  <>
                    <GetStartedButton
                      interest={product.name}
                      label={`Book a ${product.name} demo`}
                      className="px-6 py-3 text-base"
                    />
                    <Link
                      href={`/products/${product.slug}`}
                      className="focus-ring site-button-light inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold"
                    >
                      See {product.name}
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href="/contact" className="focus-ring site-button rounded-full px-6 py-3 text-center font-semibold">
                      Discuss Your Requirement
                    </Link>
                    <Link href="/services" className="focus-ring site-button-light inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold">
                      View Services
                      <ArrowRight size={16} />
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {answer && (
          <>
            <ProductAtAGlance entry={answer} />
            <ProductScreens screens={answer.screens} productName={answer.productName} />
          </>
        )}

        {isHealthcare && (
          <TrustedBy
            customers={healthCustomers}
            heading="Healthcare organisations we work with"
            className="page-x border-b border-primary-blue/10 bg-white py-12 md:py-14"
          />
        )}

        <section className="page-x bg-white py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <article>
              <p className="text-sm font-semibold uppercase text-primary-blue">Overview</p>
              <h2 className="mt-3 text-3xl font-semibold text-deep-navy md:text-5xl">{page.overview.title}</h2>
              <div className="mt-6 grid gap-5 text-base leading-8 text-dark-text/74">
                {page.overview.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {contextual.length > 0 && (
                <p className="mt-6 border-l-2 border-primary-green/50 pl-4 text-base leading-8 text-dark-text/72">
                  Worth reading alongside this:{" "}
                  {contextual.map((link, index) => (
                    <span key={link.href}>
                      <Link href={link.href} className="focus-ring rounded font-semibold text-primary-blue underline decoration-primary-blue/30 underline-offset-4 transition hover:decoration-primary-blue">
                        {link.anchor}
                      </Link>
                      {index < contextual.length - 2 ? ", " : index === contextual.length - 2 ? ", and " : "."}
                    </span>
                  ))}
                </p>
              )}
            </article>
            <aside className="rounded-[28px] border border-primary-blue/12 bg-soft-blue/45 p-6 shadow-[0_24px_70px_rgba(4,18,63,0.06)]">
              <h2 className="text-2xl font-semibold text-deep-navy">
                {product ? `Where ${product.audience} lose time` : "Common problems for Nepali businesses"}
              </h2>
              <div className="mt-6 grid gap-4">
                {page.problems.map((problem) => (
                  <div key={problem} className="flex gap-3 text-sm leading-6 text-dark-text/74">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-primary-green">
                      <Check size={15} />
                    </span>
                    <p>{problem}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="page-x bg-soft-blue/35 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-semibold uppercase text-primary-blue">{product ? "How it works" : "How We Help"}</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-deep-navy md:text-5xl">
              {product ? `What ${product.name} does about it` : "How Infobytes Nepal solves these challenges"}
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {page.solutions.map((solution) => (
                <article key={solution} className="rounded-[24px] border border-primary-blue/10 bg-white/82 p-5 shadow-[0_18px_55px_rgba(4,18,63,0.05)]">
                  <p className="leading-7 text-dark-text/74">{solution}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-x bg-white py-16 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase text-primary-blue">Included</p>
                <h2 className="mt-3 text-3xl font-semibold text-deep-navy md:text-5xl">
                  {product ? `What ${product.name} includes` : "Services and features"}
                </h2>
                <p className="mt-5 leading-7 text-dark-text/72">
                  {product
                    ? `All of this is part of ${product.name} as standard. We set it up with your own data during onboarding, so the first day is a working day.`
                    : "These areas can be shaped into a focused scope depending on your team, budget, timeline, and current workflow."}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {page.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 rounded-2xl border border-primary-blue/10 bg-white px-4 py-3 text-sm font-semibold text-deep-navy shadow-[0_12px_28px_rgba(4,18,63,0.04)]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-soft-green text-primary-green">
                      <Check size={15} strokeWidth={2.4} />
                    </span>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/*
          Product pages only: a demo offer at the point a reader has just seen
          what the product includes, rather than only at the very bottom of a
          page several screens long.
        */}
        {product && (
          <section className="page-x bg-deep-navy py-12 text-white md:py-14">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-semibold md:text-3xl">See {product.name} working on your own data</h2>
                <p className="mt-3 leading-7 text-white/75">
                  A live walkthrough on your own screens, set up with your own {demoMaterial} where you can share them. No
                  charge and no obligation.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <GetStartedButton interest={product.name} label="Book a demo" variant="light" className="px-6 py-3 text-base" />
                <a
                  href={phoneHref}
                  className="focus-ring inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3 font-semibold text-white hover:border-white"
                >
                  Call {company.phone}
                </a>
              </div>
            </div>
          </section>
        )}

        <section className="page-x bg-soft-green/35 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-semibold uppercase text-primary-blue">Process</p>
            <h2 className="mt-3 text-3xl font-semibold text-deep-navy md:text-5xl">
              {product ? `Getting started with ${product.name}` : "A practical process from idea to improvement"}
            </h2>
            {/* Five steps squeezed into five columns left each one a narrow strip of text. */}
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {page.process.map((step, index) => (
                <article key={step.title} className="rounded-[24px] border border-primary-blue/10 bg-white/86 p-5 shadow-[0_18px_55px_rgba(4,18,63,0.05)]">
                  <p className="text-sm font-semibold text-primary-blue">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-xl font-semibold text-deep-navy">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-dark-text/70">{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-x bg-white py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
            <article>
              <p className="text-sm font-semibold uppercase text-primary-blue">Why Infobytes Nepal</p>
              <h2 className="mt-3 text-3xl font-semibold text-deep-navy md:text-5xl">
                {product ? `Why ${product.name}` : "Built for practical teams in Nepal"}
              </h2>
              <div className="mt-7 grid gap-4">
                {page.reasons.map((reason) => (
                  <div key={reason} className="flex gap-3 leading-7 text-dark-text/74">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-soft-green text-primary-green">
                      <Check size={15} strokeWidth={2.4} />
                    </span>
                    <p>{reason}</p>
                  </div>
                ))}
              </div>
            </article>
            <article className="rounded-[28px] border border-primary-blue/12 bg-soft-blue/45 p-6 shadow-[0_24px_70px_rgba(4,18,63,0.06)]">
              <h2 className="text-2xl font-semibold text-deep-navy">Related services and products</h2>
              <div className="mt-6 grid gap-4">
                {page.related.map((item) => (
                  <Link key={item.href} href={item.href} className="group rounded-2xl border border-primary-blue/10 bg-white/86 p-4 transition hover:border-primary-green/40">
                    <span className="inline-flex items-center gap-2 font-semibold text-primary-blue">
                      {item.label}
                      <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                    </span>
                    <p className="mt-2 text-sm leading-6 text-dark-text/68">{item.text}</p>
                  </Link>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="page-x bg-soft-blue/35 py-16 md:py-20">
          <div className="mx-auto max-w-5xl">
            <p className="text-sm font-semibold uppercase text-primary-blue">FAQ</p>
            <h2 className="mt-3 text-3xl font-semibold text-deep-navy md:text-5xl">Common questions</h2>
            <div className="mt-8 grid gap-4">
              {page.faqs.map((faq) => (
                <article key={faq.question} className="rounded-[24px] border border-primary-blue/10 bg-white/86 p-5 shadow-[0_18px_55px_rgba(4,18,63,0.05)]">
                  <h3 className="text-lg font-semibold text-deep-navy">{faq.question}</h3>
                  <p className="mt-3 leading-7 text-dark-text/72">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <LandingGuides path={page.path} exclude={page.related.map((item) => item.href)} />

        {getCluster(page.path)?.id === "web" && <WebDesignAcrossNepal path={page.path} />}

        <InternalLinkHub sourcePath={page.path} className="page-x bg-white py-16 md:py-20" />

        <section className="page-x bg-white pb-20 pt-16">
          <div className="mx-auto max-w-4xl rounded-[20px] border border-primary-blue/10 bg-soft-blue/60 p-7 text-center md:p-9">
            {product ? (
              <>
                <p className="text-sm font-semibold uppercase text-primary-blue">Next step</p>
                <h2 className="mt-3 text-3xl font-semibold text-deep-navy md:text-4xl">Book a {product.name} demo</h2>
                <p className="mx-auto mt-4 max-w-2xl leading-7 text-dark-text/70">
                  Tell us a little about how you work today. We will show you {product.name} on your own screens, answer the
                  questions this page could not, and send a written quotation at no charge.
                </p>
                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <GetStartedButton interest={product.name} label={`Book a ${product.name} demo`} className="px-6 py-3 text-base" />
                  <a
                    href={phoneHref}
                    className="focus-ring site-button-light inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold"
                  >
                    Call {company.phone}
                  </a>
                </div>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold uppercase text-primary-blue">Ready to discuss?</p>
                <h2 className="mt-3 text-3xl font-semibold text-deep-navy md:text-4xl">Build the next practical step with Infobytes Nepal.</h2>
                <p className="mx-auto mt-4 max-w-2xl leading-7 text-dark-text/70">
                  Share your requirement, current workflow, or growth goal. We will help you identify a focused and realistic digital direction.
                </p>
                <Link href="/contact" className="focus-ring site-button-gradient mt-7 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold">
                  Contact Infobytes Nepal
                  <ArrowRight size={16} />
                </Link>
              </>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
