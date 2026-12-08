import Image from "next/image";
import type { Comparison, ProductAnswer, ProductScreen } from "@/lib/product-showcase";

/** The facts table and, where there is one, the comparison table. */
export function ProductAtAGlance({ entry }: { entry: ProductAnswer }) {
  return (
    <section className="page-x bg-white pb-16 pt-4 md:pb-20">
      {/* `grid-cols-1` so the wide table scrolls in its box instead of widening the page. */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14">
        <div>
          <h2 className="text-2xl font-semibold text-deep-navy md:text-4xl">{entry.productName} at a glance</h2>
          <table className="mt-6 w-full border-collapse text-left text-base">
            <tbody>
              {entry.facts.map((fact) => (
                <tr key={fact.label} className="border-t border-primary-blue/12 last:border-b">
                  <th scope="row" className="w-2/5 py-3 pr-4 align-top font-semibold leading-7 text-deep-navy md:w-64">
                    {fact.label}
                  </th>
                  <td className="py-3 align-top leading-7 text-dark-text/76">{fact.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {entry.comparison && <ComparisonTable comparison={entry.comparison} />}
      </div>
    </section>
  );
}

function ComparisonTable({ comparison }: { comparison: Comparison }) {
  // Wide enough that columns stay readable; the wrapper scrolls on a phone.
  const minWidth = `${9 + comparison.columns.length * 6.5}rem`;

  return (
    <div className="min-w-0">
      <h2 className="text-2xl font-semibold text-deep-navy md:text-4xl">{comparison.title}</h2>
      <p className="mt-3 max-w-3xl leading-7 text-dark-text/72">{comparison.intro}</p>
      <div
        className="focus-ring mt-6 overflow-x-auto rounded-2xl border border-primary-blue/12"
        role="region"
        aria-label={comparison.title}
        tabIndex={0}
      >
        <table className="w-full border-collapse text-left text-sm" style={{ minWidth }}>
          <thead>
            <tr className="bg-soft-blue/60">
              <td className="px-4 py-3" />
              {comparison.columns.map((column, index) => (
                <th
                  key={column}
                  scope="col"
                  className={`px-4 py-3 align-bottom font-semibold ${index === 0 ? "bg-deep-navy text-white" : "text-deep-navy"}`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row) => (
              <tr key={row.label} className="border-t border-primary-blue/10">
                <th scope="row" className="w-36 px-4 py-3 align-top font-semibold leading-6 text-deep-navy md:w-auto">
                  {row.label}
                </th>
                {row.cells.map((cell, index) => (
                  <td
                    key={comparison.columns[index]}
                    className={`px-4 py-3 align-top leading-6 ${
                      index === 0 ? "bg-soft-blue/40 font-semibold text-deep-navy" : "text-dark-text/72"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * Screenshots of the working software, at their natural shape.
 *
 * They are not cropped to a common ratio: a cut-off table reads as a broken
 * screenshot, and some of these are wide strips. They load lazily, so a visitor
 * only downloads what they scroll to.
 */
export function ProductScreens({
  screens,
  productName,
  className = "page-x bg-soft-blue/35 py-16 md:py-20",
}: {
  screens: readonly ProductScreen[];
  productName: string;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="mx-auto max-w-7xl">
        <h2 className="text-2xl font-semibold text-deep-navy md:text-4xl">{productName} screenshots</h2>
        <p className="mt-3 max-w-3xl leading-7 text-dark-text/72">
          The working software. All names and figures shown are sample data.
        </p>
        <div className="mt-8 grid grid-cols-1 items-start gap-x-6 gap-y-9 md:grid-cols-2">
          {screens.map((screen) => (
            <figure key={screen.src}>
              <Image
                src={screen.src}
                alt={screen.alt}
                width={screen.width}
                height={screen.height}
                sizes="(min-width: 1280px) 610px, (min-width: 768px) 48vw, 100vw"
                className="h-auto w-full rounded-xl border border-primary-blue/12 bg-white"
              />
              <figcaption className="mt-3 text-sm leading-6 text-dark-text/72">{screen.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
