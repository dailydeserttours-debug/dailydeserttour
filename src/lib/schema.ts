import { contactInfo, siteConfig, socialLinks } from "@/data/site";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: { "@type": "ImageObject", url: `${siteConfig.url}/images/logo.png` },
    image: `${siteConfig.url}/images/hero/hero-1.jpg`,
    description: siteConfig.description,
    telephone: contactInfo.phoneHref.replace("tel:", ""), // E.164, no spaces/dashes
    email: contactInfo.email,
    address: {
      "@type": "PostalAddress",
      ...contactInfo.addressParts,
    },
    areaServed: {
      "@type": "Country",
      name: "Morocco",
    },
    openingHoursSpecification: contactInfo.hoursSpec.map((spec) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: spec.dayOfWeek,
      opens: spec.opens,
      closes: spec.closes,
    })),
    // Entity profiles only — the Google short link is a redirect, not a profile URL.
    // Tracking query strings (e.g. Facebook's ?mibextid=) are stripped from the profile URLs.
    sameAs: socialLinks.filter((link) => link.name !== "Google").map((link) => link.href.split("?")[0]),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteConfig.url}${item.url}`,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
