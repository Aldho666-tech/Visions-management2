import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Visions Management in Bali. See open positions in social media, content production and partnership management, or send an open application.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers | Visions Management",
    description: "Open positions at Visions Management, a strategic partnership agency in Bali.",
    url: "/careers",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
