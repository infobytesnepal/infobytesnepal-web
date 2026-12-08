import Image from "next/image";
import type { Customer } from "@/lib/customers";

function Frames({ customers, copy = false }: { customers: readonly Customer[]; copy?: boolean }) {
  return (
    <ul
      className={`reel-strip ${copy ? "reel-copy" : ""}`}
      style={{ animationDuration: `${customers.length * 4}s` }}
      aria-hidden={copy || undefined}
    >
      {customers.map((customer) => (
        <li
          key={customer.name}
          className="flex w-48 shrink-0 grow flex-col items-center border-l border-primary-blue/10 px-5 py-7 text-center sm:w-60"
        >
          <span className="flex h-20 w-full items-center justify-center">
            <Image
              src={customer.logo}
              alt={copy ? "" : `${customer.name} logo`}
              width={customer.width}
              height={customer.height}
              // The browser's own lazy loading waits until a logo has already
              // rolled into view, so they are fetched up front at low priority.
              loading="eager"
              fetchPriority="low"
              className="max-h-20 w-auto max-w-full object-contain"
            />
          </span>
          <span className="mt-4 max-w-52 text-balance text-sm font-semibold leading-5 text-dark-text/72">
            {customer.name.replace("Pvt. Ltd.", "Pvt. Ltd.")}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Customer logos rolling past like a film reel, each with its name as text.
 *
 * The names are visible rather than only in `alt` so that a search engine or an
 * assistant reading the page can connect them to us, and so that a logo made of
 * a mark alone still says whose it is.
 *
 * The strip is drawn twice so that it loops without a gap. The second copy is
 * hidden from screen readers, and dropped altogether for visitors who have asked
 * for less motion (see `.reel` in globals.css).
 */
export default function TrustedBy({
  customers,
  heading,
  intro,
  className = "bg-white py-14 md:py-16",
}: {
  customers: readonly Customer[];
  heading: string;
  intro?: string;
  className?: string;
}) {
  return (
    <section className={className} aria-label={heading}>
      <div className="page-x">
        <h2 className="mx-auto max-w-7xl text-center text-2xl font-semibold text-deep-navy md:text-3xl">{heading}</h2>
        {intro && <p className="mx-auto mt-3 max-w-2xl text-center leading-7 text-dark-text/72">{intro}</p>}
      </div>
      <div className="reel mt-9 border-y border-primary-blue/10">
        <Frames customers={customers} />
        <Frames customers={customers} copy />
      </div>
    </section>
  );
}
