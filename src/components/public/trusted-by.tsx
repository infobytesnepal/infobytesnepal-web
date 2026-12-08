import Image from "next/image";
import type { Customer } from "@/lib/customers";

/**
 * Customer logos, each with its name as text.
 *
 * The names are visible rather than only in `alt` so that a search engine or an
 * assistant reading the page can connect them to us, and so that a logo made of
 * a mark alone still says whose it is.
 */
export default function TrustedBy({
  customers,
  heading,
  intro,
  className = "page-x bg-white py-14 md:py-16",
}: {
  customers: readonly Customer[];
  heading: string;
  intro?: string;
  className?: string;
}) {
  return (
    <section className={className} aria-label={heading}>
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-2xl font-semibold text-deep-navy md:text-3xl">{heading}</h2>
        {intro && <p className="mx-auto mt-3 max-w-2xl text-center leading-7 text-dark-text/72">{intro}</p>}
        <ul className="mt-9 flex flex-wrap justify-center gap-x-4 gap-y-8 md:gap-x-8">
          {customers.map((customer) => (
            <li key={customer.name} className="flex w-[8.75rem] flex-col items-center text-center sm:w-44">
              <span className="flex h-20 w-full items-center justify-center">
                <Image
                  src={customer.logo}
                  alt={`${customer.name} logo`}
                  width={customer.width}
                  height={customer.height}
                  sizes="176px"
                  className="max-h-20 w-auto max-w-full object-contain"
                />
              </span>
              <span className="mt-3 text-sm font-semibold leading-5 text-dark-text/72">{customer.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
