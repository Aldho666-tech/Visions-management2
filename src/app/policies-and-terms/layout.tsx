import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Policies & Terms",
  description: "Policies and terms of use for the Visions Management website.",
  alternates: { canonical: "/policies-and-terms" },
  openGraph: { title: "Policies & Terms | Visions Management", description: "Policies and terms of use for the Visions Management website.", url: "/policies-and-terms" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
