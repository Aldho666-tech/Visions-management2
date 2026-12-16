import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Branding, partnership management, digital presence and content production for hospitality and lifestyle brands in Bali, with selected projects.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Services | Visions Management", description: "Branding, partnership management, digital presence and content production for hospitality and lifestyle brands in Bali, with selected projects.", url: "/services" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
