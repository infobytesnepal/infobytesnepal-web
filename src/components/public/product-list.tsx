import { ArrowRight } from "lucide-react";
import Link from "next/link";
import CmsImage from "@/components/public/cms-image";
import { stackingCards } from "@/lib/content";

/**
 * The six products on the home page, one ruled row each.
 *
 * These were tall cards that piled up as you scrolled, which took four screens
 * of scrolling and most of a card's height was empty. Each row links to the page
 * that answers the category search, which most visitors know before they know
 * the product's name.
 */
export default function ProductList({ products }: { products: { name: string; logoUrl: string }[] }) {
  return (
    <section className="page-x bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow">Our products</p>
        <h2 className="mt-3 max-w-2xl text-3xl text-deep-navy md:text-5xl">
          Software we build and support ourselves<span className="accent-dot">.</span>
        </h2>
        <ul className="mt-12 border-b border-deep-navy/15">
          {stackingCards.map((card) => {
            const product = products.find((item) => item.name.toLowerCase() === card.product.toLowerCase());
            return (
              <li
                key={card.title}
                className="grid gap-x-10 gap-y-5 border-t border-deep-navy/15 py-8 md:grid-cols-[11rem_minmax(0,1fr)] md:items-center lg:grid-cols-[11rem_minmax(0,1fr)_17rem]"
              >
                <div className="flex h-16 w-44 items-center">
                  {product && (
                    <CmsImage
                      src={product.logoUrl}
                      alt={`${product.name} logo`}
                      width={352}
                      height={128}
                      className="h-full w-full object-contain object-left"
                    />
                  )}
                </div>
                <div>
                  <h3 className="text-2xl text-deep-navy">{card.title}</h3>
                  <p className="mt-2 max-w-2xl leading-7 text-dark-text/72">{card.description}</p>
                </div>
                <Link
                  href={card.href}
                  className="focus-ring group inline-flex items-center gap-2 justify-self-start rounded font-semibold text-primary-blue md:col-start-2 lg:col-start-3"
                >
                  {card.linkLabel}
                  <ArrowRight size={16} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
