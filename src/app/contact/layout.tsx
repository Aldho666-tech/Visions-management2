import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Visions Management by email or WhatsApp to start a partnership or project in Bali.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact | Visions Management", description: "Get in touch with Visions Management by email or WhatsApp to start a partnership or project in Bali.", url: "/contact" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
