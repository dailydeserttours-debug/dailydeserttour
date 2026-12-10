import type { Metadata } from "next";
import { NotFoundView } from "@/components/NotFoundView";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page could not be found. Browse our private Morocco desert tours or get in touch.",
};

export default function NotFound() {
  return <NotFoundView lang="en" />;
}
