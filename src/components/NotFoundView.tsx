import Link from "next/link";
import { contactInfo } from "@/data/site";
import { localizeHref, type Locale } from "@/data/i18n";

const copy = {
  en: {
    code: "Error 404",
    title: "We couldn\u2019t find that page",
    body: "The link may be out of date. Browse our Morocco desert tours, or get in touch and we\u2019ll help you find the right trip.",
    tours: "Browse all tours",
    contact: "Contact us",
  },
  it: {
    code: "Errore 404",
    title: "Non abbiamo trovato questa pagina",
    body: "Il link potrebbe non essere aggiornato. Scopri i nostri tour nel deserto del Marocco, oppure contattaci e ti aiuteremo a trovare il viaggio giusto.",
    tours: "Vedi tutti i tour",
    contact: "Contattaci",
  },
} as const;

export function NotFoundView({ lang }: { lang: Locale }) {
  const t = copy[lang];
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-terracotta-600">{t.code}</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-night-800 sm:text-4xl">{t.title}</h1>
      <p className="mt-4 text-night-600">{t.body}</p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href={localizeHref("/trip", lang)}
          className="rounded-full bg-terracotta-600 px-6 py-3 text-sm font-semibold text-white hover:bg-terracotta-700"
        >
          {t.tours}
        </Link>
        <Link
          href={localizeHref("/contact", lang)}
          className="rounded-full border border-night-300 px-6 py-3 text-sm font-semibold text-night-800 hover:bg-sand-50"
        >
          {t.contact}
        </Link>
        <a href={contactInfo.whatsappHref} className="text-sm font-semibold text-terracotta-700 underline">
          WhatsApp
        </a>
      </div>
    </section>
  );
}
