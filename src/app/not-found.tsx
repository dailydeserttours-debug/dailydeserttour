import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { contactInfo } from "@/data/site";


export const metadata: Metadata = {
  title: "Page not found",
  description: "This page could not be found. Browse our private Morocco desert tours or get in touch.",
};

export default function NotFound() {
  return (
    <>
      <Header lang="en" />
      <main id="main" className="flex-1">
        <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-terracotta-600">Error 404</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-night-800 sm:text-4xl">
            We couldn&rsquo;t find that page
          </h1>
          <p className="mt-4 text-night-600">
            The link may be out of date. Browse our Morocco desert tours, or get in touch and we&rsquo;ll help you find
            the right trip.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/trip"
              className="rounded-full bg-terracotta-600 px-6 py-3 text-sm font-semibold text-white hover:bg-terracotta-700"
            >
              Browse all tours
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-night-300 px-6 py-3 text-sm font-semibold text-night-800 hover:bg-sand-50"
            >
              Contact us
            </Link>
            <a href={contactInfo.whatsappHref} className="text-sm font-semibold text-terracotta-700 underline">
              WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer lang="en" />
    </>
  );
}
