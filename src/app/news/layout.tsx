import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News & Events",
  description: "News, articles and upcoming community events from Visions Management and our partners in Bali.",
  alternates: { canonical: "/news" },
  openGraph: { title: "News & Events | Visions Management", description: "News, articles and upcoming community events from Visions Management and our partners in Bali.", url: "/news" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
