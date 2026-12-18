import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import { CreatorPackagePopup } from "@/components/CreatorPackage";
import { SITE_URL, SITE_NAME, OG_IMAGE } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Visions Management | Strategic Partnership Agency in Bali",
    template: "%s | Visions Management",
  },
  description:
    "Visions Management is a strategic partnership agency in Bali. We help businesses with branding, partnership management, digital presence and content production.",
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: "/",
    title: "Visions Management | Strategic Partnership Agency in Bali",
    description:
      "Your business buddies in Bali: branding, partnership management, digital presence and content production.",
    images: [{ url: OG_IMAGE }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  verification: { google: "fWV3yJc8AcplRBdnJlqS5i6-hNNVxiqeFBNv5aLTnDE" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${instrument.variable} antialiased`}>
      <body className="bg-[#F8F7F4] text-[#171717]">
        {children}
        <WhatsAppFloat />
        <CreatorPackagePopup />
      </body>
    </html>
  );
}
