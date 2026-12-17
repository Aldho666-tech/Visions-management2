import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Visions Management in Bali. Internships in social media and photography, and freelance production roles for students, fresh graduates and creatives.",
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
