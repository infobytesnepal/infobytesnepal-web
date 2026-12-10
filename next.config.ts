import type { NextConfig } from "next";

/**
 * RFC 8288 Link relations advertised to agents.
 *
 * These are sent as one comma-separated `Link` header rather than several, which
 * the RFC allows and every parser handles. The relation names are the registered
 * IANA ones where a registered one exists; the MCP and Agent Skills relations
 * have no registration, so they use the extension form the RFC requires for
 * anything unregistered — an absolute URI rather than a bare token.
 *
 * Paths are relative so the header stays correct on both the .com and the
 * .com.np domain.
 */
const agentLinks = [
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
  '</api/openapi.json>; rel="service-desc"; type="application/openapi+json"',
  '</docs/api>; rel="service-doc"; type="text/html"',
  '</api/v1/health>; rel="status"; type="application/json"',
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</auth.md>; rel="describedby"; type="text/markdown"',
  '</sitemap.xml>; rel="sitemap"; type="application/xml"',
  '</.well-known/mcp/server-card.json>; rel="https://modelcontextprotocol.io/rel/server-card"; type="application/json"',
  '</.well-known/agent-skills/index.json>; rel="https://agentskills.io/rel/skills-index"; type="application/json"',
].join(", ");

/** The shorter set carried by every other page, so an agent that lands deep in
 * the site still finds the catalog without going back to the homepage. */
const siteWideLinks = [
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
  '</llms.txt>; rel="describedby"; type="text/plain"',
].join(", ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    /*
      Files are served as they are. On 2026-12-08 the site used up the hosting
      plan's 5,000 image transformations a month, and from then on every image
      not already cached came back as "402 Payment Required": a broken image on
      a live page. Each image costs one transformation per size per format, so
      normal growth would reach the limit again.

      The price is that nothing shrinks an image any more, so it has to be
      saved at a sensible size in the first place. See AGENTS.md.
    */
    unoptimized: true,
  },
  // Only the icons actually used are pulled into the client bundle instead of
  // the whole lucide-react barrel file.
  experimental: {
    /*
      `inlineCss` was tried on 2026-10-13 and removed. It is recommended for
      Tailwind sites, but this site's stylesheet is ~91 KB uncompressed, and
      inlined it went into both the HTML and the RSC payload: a landing page's
      HTML grew from ~22 KB to 76 KB gzipped (468 KB raw), and first contentful
      paint got ~0.3 s slower on every page measured on a slow-4G profile. A
      separate cached stylesheet is the better trade here.
    */
    optimizePackageImports: ["lucide-react", "framer-motion"],
    serverActions: {
      // The job application form accepts a CV up to 5MB. Server Actions cap the
      // request body at 1MB by default, which would reject a normal PDF résumé
      // before the action ever ran. The headroom covers the base64 encoding
      // overhead plus the other form fields.
      bodySizeLimit: "7mb",
    },
  },
  /**
   * The `.well-known` documents are generated, not static files, so they are
   * route handlers reached through a rewrite. A directory literally named
   * `.well-known` under `app/` would depend on how the router treats a
   * leading-dot segment; a rewrite depends on nothing and keeps the handlers
   * where the rest of the API lives.
   */
  /**
   * URLs the previous WordPress site owned, kept alive as 301s.
   *
   * Search Console still lists these under "Not found (404)" — `/category/…` is
   * the WordPress category-archive prefix and `/services/…` was a WP page path,
   * so both are Google remembering a site that no longer exists. A 404 is the
   * correct answer for a genuinely deleted page and does no harm, but these two
   * have obvious live equivalents, and a 301 passes on whatever link equity
   * they accumulated instead of discarding it.
   *
   * Deliberately narrow. Catch-all rules that send every unknown legacy path to
   * the homepage are worse than the 404 they replace: Google treats a redirect
   * to an irrelevant page as a soft 404, and it hides genuine mistakes. Anything
   * without a real equivalent should keep returning 404.
   *
   * Sources are written without a trailing slash because `trailingSlash` is
   * false, so `/services/web-development/` is normalised before matching.
   */
  async redirects() {
    return [
      {
        source: "/services/web-development",
        destination: "/web-development-company-in-nepal",
        permanent: true,
      },
      {
        source: "/category/web-development",
        destination: "/web-development-company-in-nepal",
        permanent: true,
      },
      // The product was renamed from Pravyo to Praavyo on 2026-12-09.
      { source: "/products/pravyo", destination: "/products/praavyo", permanent: true },
      /*
        Purseol and LeadRack were taken off the site "for now" on 2026-12-09
        (unpublished in the CMS). Temporary, so search engines keep the old URLs
        in mind; delete these two lines when either product is published again.
      */
      { source: "/products/purseol", destination: "/products", permanent: false },
      { source: "/products/leadrack", destination: "/products", permanent: false },
    ];
  },
  async rewrites() {
    return [
      { source: "/.well-known/api-catalog", destination: "/api/well-known/api-catalog" },
      { source: "/.well-known/mcp/server-card.json", destination: "/api/well-known/mcp-server-card" },
      { source: "/.well-known/agent-skills/index.json", destination: "/api/well-known/agent-skills-index" },
      { source: "/.well-known/agent-skills/:skill/SKILL.md", destination: "/api/well-known/agent-skills/:skill" },
    ];
  },
  async headers() {
    return [
      {
        source: "/",
        headers: [{ key: "Link", value: agentLinks }],
      },
      /**
       * CORS for everything an agent is meant to call.
       *
       * Declared here rather than inside the route handlers because a handler
       * that exports its own `OPTIONS` is treated as dynamic by Next: it would
       * cost a function invocation per request and, worse, leave nothing for
       * `revalidatePath` to invalidate when the admin publishes a product. With
       * the headers in config the handlers stay static, and Next's built-in
       * `OPTIONS` answers preflights with these same headers attached.
       *
       * The wildcard origin is safe here specifically because these paths are
       * read-only, carry no credentials, and expose nothing that is not already
       * on a public page. Do not extend this matcher to /admin-infobytesnepal.
       */
      {
        source: "/:path(api/.*|\\.well-known/.*|auth\\.md|llms\\.txt)",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, HEAD, POST, OPTIONS" },
          {
            key: "Access-Control-Allow-Headers",
            value: "content-type, accept, mcp-protocol-version, mcp-session-id",
          },
          { key: "Access-Control-Max-Age", value: "86400" },
        ],
      },
      /*
        Files in /public are served by Vercel with `max-age=0, must-revalidate`
        unless told otherwise, so every page view re-checked every logo, photo,
        and icon with the server. These are not content-hashed — a logo can be
        replaced under the same name — so they get a day of fresh cache and a
        week of serving the cached copy while it revalidates, not a year of
        `immutable`. A replacement is visible within a day at worst.
      */
      {
        source: "/:path(assets/.*|favicon\\.ico|favicon\\.png|icon\\.png|apple-icon\\.png)",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/admin-infobytesnepal/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
      {
        // `:path+` rather than `:path*` so this does not also match "/" and
        // send the homepage a second, redundant Link header alongside the full
        // one above.
        source: "/:path+",
        headers: [{ key: "Link", value: siteWideLinks }],
      },
    ];
  },
};

export default nextConfig;
