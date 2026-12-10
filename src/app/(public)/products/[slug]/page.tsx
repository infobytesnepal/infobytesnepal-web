import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, ExternalLink } from "lucide-react";
import Breadcrumbs, { breadcrumbSchema } from "@/components/public/breadcrumbs";
import GetStartedButton from "@/components/public/get-started-button";
import InternalLinkHub from "@/components/public/internal-links";
import ProductLogo from "@/components/public/product-logo";
import { ProductScreens } from "@/components/public/product-showcase";
import TrustedBy from "@/components/public/trusted-by";
import { productAgentProfiles, productCategories, productFaqs, productSeoDefaults } from "@/lib/content";
import { healthCustomers } from "@/lib/customers";
import { getProductBySlug, getProducts } from "@/lib/data";
import { productScreens } from "@/lib/product-showcase";
import { getCanonicalSiteUrl } from "@/lib/utils";

type Props = {
  params: Promise<{ slug: string }>;
};

/** Matches `/products`: six hours keeps a detail page in step with the
 * catalogue listing it. */
export const revalidate = 21600;

/**
 * Without this the route was fully dynamic, so every visit to a product page
 * cost a function invocation and a Turso query before anything could be sent.
 * The slugs are known at build time — the products listing and the sitemap both
 * already enumerate them — so there is no reason to discover them one visitor at
 * a time.
 *
 * `dynamicParams` stays at its default of true: a product published from the
 * admin after this build still renders on first request rather than 404ing, and
 * the write path invalidates these paths anyway.
 */
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  const defaults = productSeoDefaults[product.slug] || {
    title: `${product.name} | Infobytes Nepal`,
    description: product.shortDescription,
  };
  const title = product.seoTitle && product.seoTitle !== `${product.name} | Infobytes Nepal` ? product.seoTitle : defaults.title;
  const description = product.seoDescription && product.seoDescription !== product.shortDescription ? product.seoDescription : defaults.description;
  const url = `${getCanonicalSiteUrl()}/products/${product.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Infobytes Nepal",
      images: product.ogImage ? [{ url: product.ogImage, alt: product.name }] : undefined,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: product.ogImage ? [product.ogImage] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product || !product.isPublished) notFound();

  const siteUrl = getCanonicalSiteUrl();
  const productUrl = `${siteUrl}/products/${product.slug}`;
  const productPath = `/products/${product.slug}`;
  /**
   * Both of these already existed as data and were rendered nowhere.
   *
   * `productAgentProfiles` was written for llms.txt and /api/v1/products, so an
   * agent calling the API got a structured capability list while a person
   * reading the page got the same information buried in seven paragraphs of
   * prose — and so did the crawler, which has no way to lift a feature list out
   * of a paragraph. `productFaqs` is new and exists for the same reason: a
   * branded search ("nidanyo lab software nepal") lands here already knowing the
   * name, and this page had no answer to "what is it" that anything could quote.
   */
  const profile = productAgentProfiles[product.slug];
  const faqs = productFaqs[product.slug] ?? [];
  const category = productCategories[product.slug];
  const screens = productScreens[product.slug] ?? [];
  const isHealthcare = product.slug === "clinicnp" || product.slug === "nidanyo";
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: product.name, href: productPath },
  ];
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      // The category landing pages point at this id. See seo-landing-page.tsx.
      "@id": `${productUrl}#software`,
      name: product.name,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: category?.name,
      countriesSupported: "NP",
      screenshot: screens.length
        ? screens.map((screen) => ({
            "@type": "ImageObject",
            contentUrl: `${siteUrl}${screen.src}`,
            width: screen.width,
            height: screen.height,
            caption: screen.caption,
          }))
        : undefined,
      operatingSystem: "Web, Android, iOS",
      description: product.shortDescription,
      url: productUrl,
      image: product.logoUrl ? `${siteUrl}${product.logoUrl}` : undefined,
      /**
       * Quote-only, and the markup has to say so.
       *
       * This block previously published `price: "0"` in USD for every product,
       * which is a machine-readable claim that the products (ClinicNP, Nidanyo,
       * Serviol, Praavyo, and the rest) are free. None of them are: all are
       * quoted by team, clinic, or lab size and modules. A rich result is not worth a price we
       * would have to correct in public, and an answer engine lifting "free"
       * from here costs a sales conversation before anyone reaches the page.
       *
       * `PriceSpecification` without a `price` is the honest form: it states a
       * currency and points at where a real figure comes from, without
       * asserting an amount. Google will not render an offer chip from this,
       * which is the intended trade.
       */
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "NPR",
          valueAddedTaxIncluded: false,
        },
        url: `${siteUrl}/contact`,
      },
      publisher: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "Infobytes Nepal", url: siteUrl },
      ...(profile
        ? {
            /**
             * The category names this product answers to. Somebody looking for
             * Nidanyo rarely types "Nidanyo" first — they type "lab software in
             * Nepal" or "LIS", and `alternateName` is where a search engine
             * reads the aliases of an entity.
             */
            alternateName: profile.alsoKnownAs,
            featureList: profile.capabilities,
            ...(profile.website ? { sameAs: [profile.website] } : {}),
            audience: { "@type": "Audience", audienceType: profile.audience },
          }
        : {}),
    },
    breadcrumbSchema(crumbs),
    ...(faqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${productUrl}#faq`,
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className="page-x bg-white pt-32">
        <div className="mx-auto max-w-5xl">
          <Breadcrumbs crumbs={crumbs} />
          <section className="rounded-2xl border border-primary-blue/12 bg-white p-7  md:p-12">
            <ProductLogo src={product.logoUrl} name={product.name} size="detail" priority />
            {/* Brand and category in one heading: people search for the category. */}
            <h1 className="mt-7 text-4xl font-semibold leading-tight text-deep-navy md:text-6xl">
              {category ? `${product.name}: ${category.name} in Nepal` : product.name}
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-9 text-dark-text/76">{product.shortDescription}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <GetStartedButton interest={product.name} />
              {profile?.website && (
                <a
                  href={profile.website}
                  target="_blank"
                  rel="noopener"
                  className="focus-ring site-button-light inline-flex items-center gap-2 px-6 py-3 font-semibold"
                >
                  Visit {profile.website.replace(/^https?:\/\//, "")}
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </section>
          {screens.length > 0 && (
            <ProductScreens screens={screens} productName={product.name} className="mt-14" />
          )}
          <section className="mx-auto mt-12 max-w-3xl text-lg leading-9 text-dark-text/78">
            {product.fullDescription.split("\n").map((paragraph) => (
              <p key={paragraph} className="mb-6">
                {paragraph}
              </p>
            ))}
          </section>

          {profile && profile.capabilities.length > 0 && (
            <section className="mt-6 pb-4">
              <p className="text-sm font-semibold text-primary-blue">What it covers</p>
              <h2 className="mt-3 text-3xl font-semibold text-deep-navy md:text-4xl">
                {product.name} module by module
              </h2>
              <p className="mt-4 max-w-3xl leading-7 text-dark-text/72">{profile.audience}</p>
              {category && category.links.length > 0 && (
                <p className="mt-4 max-w-3xl leading-7 text-dark-text/72">
                  Read more:{" "}
                  {category.links.map((link, index) => (
                    <span key={link.href}>
                      {index > 0 ? ", " : ""}
                      <Link
                        href={link.href}
                        className="focus-ring rounded font-semibold text-primary-blue underline decoration-primary-blue/30 underline-offset-4"
                      >
                        {link.label}
                      </Link>
                    </span>
                  ))}
                  .
                </p>
              )}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {profile.capabilities.map((capability) => (
                  <div
                    key={capability}
                    className="flex items-start gap-3 rounded-xl border border-primary-blue/10 bg-white px-4 py-3 text-sm font-semibold text-deep-navy"
                  >
                    <span className="mt-0.5 flex h-6 w-5 shrink-0 items-center text-primary-green">
                      <Check size={15} strokeWidth={2.4} />
                    </span>
                    {capability}
                  </div>
                ))}
              </div>
            </section>
          )}

          {faqs.length > 0 && (
            <section className="mt-14 pb-16">
              <p className="text-sm font-semibold text-primary-blue">FAQ</p>
              <h2 className="mt-3 text-3xl font-semibold text-deep-navy md:text-4xl">
                Common questions about {product.name}
              </h2>
              <div className="mt-8 grid gap-4">
                {faqs.map((faq) => (
                  <article
                    key={faq.question}
                    className="rounded-2xl border border-primary-blue/10 bg-soft-blue/35 p-5"
                  >
                    <h3 className="text-lg font-semibold text-deep-navy">{faq.question}</h3>
                    <p className="mt-3 leading-7 text-dark-text/72">{faq.answer}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {!profile && faqs.length === 0 && <div className="pb-16" />}
        </div>
      </article>
      {isHealthcare && <TrustedBy customers={healthCustomers} heading="Healthcare organisations we work with" />}
      <InternalLinkHub
        sourcePath={productPath}
        heading={`Where ${product.name} fits with the rest of our work`}
        className="page-x bg-soft-blue/30 py-16 md:py-20"
      />
    </>
  );
}
