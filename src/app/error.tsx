"use client";

import Link from "next/link";
import { contactInfo } from "@/data/site";

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main id="main" className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-night-800 sm:text-4xl">Something went wrong</h1>
      <p className="mt-4 text-night-600">
        This page failed to load. Please try again, or contact us directly at{" "}
        <a href={`mailto:${contactInfo.email}`} className="font-medium text-terracotta-700 underline">
          {contactInfo.email}
        </a>
        .
      </p>
      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-full bg-terracotta-600 px-6 py-3 text-sm font-semibold text-white hover:bg-terracotta-700"
        >
          Try again
        </button>
        <Link href="/" className="text-sm font-semibold text-terracotta-700 underline">
          Home
        </Link>
      </div>
    </main>
  );
}
