import type { Metadata } from "next";
import { NotFoundView } from "@/components/NotFoundView";

export const metadata: Metadata = {
  title: "Pagina non trovata",
  description: "Questa pagina non esiste. Scopri i nostri tour privati nel deserto del Marocco o contattaci.",
};

export default function NotFoundIt() {
  return <NotFoundView lang="it" />;
}
