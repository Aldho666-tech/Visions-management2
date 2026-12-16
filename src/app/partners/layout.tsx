import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clients & Partners",
  description: "Brands, businesses and communities across Bali that work with Visions Management, from The Bowl and Balisabi to Gili Gili Fast Boat.",
  alternates: { canonical: "/partners" },
  openGraph: { title: "Clients & Partners | Visions Management", description: "Brands, businesses and communities across Bali that work with Visions Management, from The Bowl and Balisabi to Gili Gili Fast Boat.", url: "/partners" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
