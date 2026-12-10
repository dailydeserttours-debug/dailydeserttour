import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { RootShell } from "@/components/RootShell";
import { rootMetadata } from "@/lib/rootMetadata";

export const metadata = rootMetadata;

// Root layout for the Italian site (/it/*), so `<html lang="it">` is in the static HTML.
export default function ItLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell lang="it">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-night-800 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white">
        Vai al contenuto principale
      </a>
      <Header lang="it" />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>
      <Footer lang="it" />
      <WhatsAppButton lang="it" />
      <ScrollToTopButton lang="it" />
    </RootShell>
  );
}
