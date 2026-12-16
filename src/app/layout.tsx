import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";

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
  title: "VISIONS MANAGEMENT | Strategic Partnership Agency",
  description:
    "We help businesses identify, build, and manage strategic partnerships that unlock new opportunities and create lasting business value.",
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
      </body>
    </html>
  );
}
