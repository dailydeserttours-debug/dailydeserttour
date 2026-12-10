import type { Metadata } from "next";
import { NotFoundView } from "@/components/NotFoundView";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page could not be found. Browse our private Morocco desert tours or get in touch.",
  // Replace the site-wide share tags (which point at the home page) on this error page.
  openGraph: { title: "Page not found", description: "This page could not be found. Browse our private Morocco desert tours or get in touch.", url: undefined, images: [] },
  twitter: { title: "Page not found", description: "This page could not be found. Browse our private Morocco desert tours or get in touch." },
};

export default function NotFound() {
  return <NotFoundView lang="en" />;
}
