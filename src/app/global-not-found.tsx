import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { NotFoundView } from "@/components/NotFoundView";
import { RootShell } from "@/components/RootShell";
import { rootMetadata } from "@/lib/rootMetadata";

// 404 for URLs that match no route at all. With two root layouts there is no single layout to compose
// this from, so Next's (experimental) global-not-found renders the whole document itself.
export const metadata: Metadata = {
  ...rootMetadata,
  title: "Page not found",
  description: "This page could not be found. Browse our private Morocco desert tours or get in touch.",
};

export default function GlobalNotFound() {
  return (
    <RootShell lang="en">
      <Header lang="en" />
      <main id="main" className="flex-1">
        <NotFoundView lang="en" />
      </main>
      <Footer lang="en" />
    </RootShell>
  );
}
