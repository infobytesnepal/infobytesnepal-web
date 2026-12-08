import Link from "next/link";
import CmsImage from "@/components/public/cms-image";
import { team } from "@/lib/team";
import { getCanonicalSiteUrl } from "@/lib/utils";

export default function TeamSection() {
  const siteUrl = getCanonicalSiteUrl();

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Infobytes Nepal Team",
    itemListElement: team.map((member, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Person",
        "@id": `${siteUrl}/team/${member.slug}#person`,
        name: member.name,
        jobTitle: member.role,
        url: `${siteUrl}/team/${member.slug}`,
        image: `${siteUrl}${member.image}`,
        worksFor: { "@type": "Organization", name: "Infobytes Nepal", url: siteUrl },
      },
    })),
  };

  return (
    <section id="team" className="mx-auto mt-24 max-w-7xl scroll-mt-28 md:mt-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-2xl">
        <span className="eyebrow">Our People</span>
        <h2 className="mt-3 text-3xl font-semibold text-deep-navy md:text-5xl">Meet the team behind Infobytes Nepal</h2>
        <p className="mt-5 leading-8 text-dark-text/72">
          The people who plan, build, and support your project.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {team.map((member) => (
          <Link
            key={member.slug}
            href={`/team/${member.slug}`}
            className="focus-ring group block"
            aria-label={`${member.name}, ${member.role} at Infobytes Nepal`}
          >
            <article>
              <div className="relative h-56 overflow-hidden rounded-2xl bg-soft-blue sm:h-72">
                <CmsImage
                  src={member.image}
                  alt={`${member.name}, ${member.role} at Infobytes Nepal`}
                  width={420}
                  height={520}
                  className="absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
                />
              </div>
              <h3 className="mt-4 text-xl text-deep-navy transition-colors group-hover:text-primary-blue">{member.name}</h3>
              <p className="mt-1 text-sm leading-5 text-dark-text/72">{member.role}</p>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
