import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { RootShell } from "@/components/RootShell";
import { rootMetadata } from "@/lib/rootMetadata";

export const metadata = rootMetadata;

// Root layout for the English site (no URL prefix). The Italian site has its own root layout in src/app/it.
export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell lang="en">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-night-800 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white">
        Skip to main content
      </a>
      <Header lang="en" />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>
      <Footer lang="en" />
      <WhatsAppButton lang="en" />
      <ScrollToTopButton lang="en" />
    </RootShell>
  );
}
