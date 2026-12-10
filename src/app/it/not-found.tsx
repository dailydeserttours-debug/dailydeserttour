import type { Metadata } from "next";
import { NotFoundView } from "@/components/NotFoundView";

export const metadata: Metadata = {
  title: "Pagina non trovata",
  description: "Questa pagina non esiste. Scopri i nostri tour privati nel deserto del Marocco o contattaci.",
  // Replace the site-wide share tags (which point at the home page) on this error page.
  openGraph: { title: "Pagina non trovata", description: "Questa pagina non esiste. Scopri i nostri tour privati nel deserto del Marocco o contattaci.", url: undefined, images: [] },
  twitter: { title: "Pagina non trovata", description: "Questa pagina non esiste. Scopri i nostri tour privati nel deserto del Marocco o contattaci." },
};

export default function NotFoundIt() {
  return <NotFoundView lang="it" />;
}
