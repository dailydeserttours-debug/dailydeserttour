import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // Two root layouts (EN + IT) mean there is no single layout to compose the 404 for unmatched URLs from.
    globalNotFound: true,
  },
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    qualities: [75, 80, 90],
    // Optimized images otherwise get max-age=0; the source files only change on deploy.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Legacy WordPress blog posts lived at the domain root; the new site nests them under /blog/.
      {
        source: "/explore-the-best-of-morocco-top-tours-for-every-type-of-traveler",
        destination: "/blog/explore-the-best-of-morocco-top-tours-for-every-type-of-traveler",
        permanent: true,
      },
      {
        source: "/15-things-to-do-in-marrakech-and-around",
        destination: "/blog/15-things-to-do-in-marrakech-and-around",
        permanent: true,
      },
      // No matching post on the new site for this slug — send to the blog index rather than 404.
      {
        source: "/10-sun-hats-for-beach-days-long-hikes-and-everything-in-between",
        destination: "/blog",
        permanent: true,
      },

      // Slug renamed to match the tour's actual route (Fes -> Marrakech via Merzouga).
      {
        source: "/trip/3-days-desert-tour-from-fes-to-merzouga",
        destination: "/trip/3-days-desert-tour-from-fes-to-marrakech",
        permanent: true,
      },
      {
        source: "/it/trip/3-days-desert-tour-from-fes-to-merzouga",
        destination: "/it/trip/3-days-desert-tour-from-fes-to-marrakech",
        permanent: true,
      },

      // Legacy page slugs.
      { source: "/terms-and-conditions", destination: "/terms", permanent: true },
      { source: "/terms-and-conditions-2", destination: "/terms", permanent: true },
      { source: "/destination", destination: "/destinations", permanent: true },

      // Old WP Travel Engine / theme-demo pages with no new-site equivalent — send to the closest section.
      { source: "/trip-types", destination: "/trip", permanent: true },
      { source: "/trip-types-2", destination: "/trip", permanent: true },
      { source: "/trip-search-result", destination: "/trip", permanent: true },
      { source: "/trip-search-result-2", destination: "/trip", permanent: true },
      { source: "/search-result", destination: "/trip", permanent: true },
      { source: "/activities", destination: "/trip", permanent: true },
      { source: "/activities-2", destination: "/trip", permanent: true },
      // Old per-city taxonomy pages map to the matching destination page.
      { source: "/trip-types/tour-from-:city(marrakech|fes|casablanca|tangier|ouarzazate|agadir|errachidia)", destination: "/destinations/:city", permanent: true },
      // Legacy WP Travel Engine taxonomy sub-pages (e.g. /trip-types/tour-from-ouarzazate) — Search Console
      // still lists these as 404s / indexed. `:path+` needs at least one segment, so the exact rules above still apply.
      { source: "/trip-types/:path+", destination: "/trip", permanent: true },
      { source: "/activities/:path+", destination: "/trip", permanent: true },
      { source: "/destination/:path+", destination: "/destinations", permanent: true },

      // Legacy WordPress taxonomy archives and RSS feeds — Search Console lists these as "crawled, not indexed".
      // Order matters: category/tag (incl. their /feed) first, then specific feeds, then the generic "<page>/feed".
      { source: "/category/:path+", destination: "/blog", permanent: true },
      { source: "/tag/:path+", destination: "/blog", permanent: true },
      { source: "/comments/feed", destination: "/blog", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
      { source: "/15-things-to-do-in-marrakech-and-around/feed", destination: "/blog/15-things-to-do-in-marrakech-and-around", permanent: true },
      { source: "/trip/feed", destination: "/trip", permanent: true },
      { source: "/blog/feed", destination: "/blog", permanent: true },
      { source: "/author/:path+", destination: "/blog", permanent: true },
      { source: "/trip/:slug/feed", destination: "/trip/:slug", permanent: true },
      { source: "/blog/:slug/feed", destination: "/blog/:slug", permanent: true },

      { source: "/travellers-information", destination: "/about", permanent: true },
      { source: "/travellers-information-2", destination: "/about", permanent: true },

      { source: "/enquiry-thank-you-page", destination: "/contact", permanent: true },
      { source: "/enquiry-thank-you-page-2", destination: "/contact", permanent: true },
      { source: "/thank-you", destination: "/contact", permanent: true },
      { source: "/thank-you-2", destination: "/contact", permanent: true },

      { source: "/home-01", destination: "/", permanent: true },
      { source: "/home-02", destination: "/", permanent: true },
      { source: "/home-04", destination: "/", permanent: true },
      { source: "/home-05", destination: "/", permanent: true },

      { source: "/wp-travel-engine-checkout", destination: "/", permanent: true },
      { source: "/wp-travel-engine-checkout-2", destination: "/", permanent: true },
      { source: "/wp-travel-engine-cart", destination: "/", permanent: true },
      { source: "/wp-travel-engine-cart-2", destination: "/", permanent: true },
      { source: "/checkout", destination: "/", permanent: true },
      { source: "/my-account", destination: "/", permanent: true },
      { source: "/my-account-2", destination: "/", permanent: true },
      { source: "/wishlist", destination: "/", permanent: true },
      { source: "/wishlist-2", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      // Unhashed files in public/ otherwise get max-age=0 and browsers revalidate every image on every visit.
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      {
        source: "/:path*",
        headers: [
          // Enforced. Allowed third parties: FormSubmit (contact/inquiry forms), Vercel vitals, Google Maps embed on /contact.
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob:",
              "font-src 'self'",
              "connect-src 'self' https://formsubmit.co https://vitals.vercel-insights.com",
              "frame-src https://www.google.com https://maps.google.com",
              "form-action 'self' https://formsubmit.co",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "object-src 'none'",
            ].join("; "),
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
};

export default nextConfig;
