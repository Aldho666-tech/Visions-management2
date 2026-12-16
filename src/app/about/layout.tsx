import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Visions Management, a Bali partnership agency. See our work in social media management, content production, branding and partnership management.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About | Visions Management", description: "Meet Visions Management, a Bali partnership agency. See our work in social media management, content production, branding and partnership management.", url: "/about" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
