import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@/app/globals.css";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { bodyFont, displayFont } from "@/lib/fonts";
import type { Locale } from "@/data/i18n";

/**
 * The <html>/<body> shell. There are two root layouts (English in `(main)`, Italian in `it`) so that
 * `<html lang>` is correct in the static HTML for each locale — no headers()/middleware, so every page
 * stays statically generated.
 */
export function RootShell({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
