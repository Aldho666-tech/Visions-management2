import type { PartnerLogo } from "@/components/ui/PartnerLogoLoop";

/** Brands Visions works for (top running row). */
export const clientLogos: PartnerLogo[] = [
  { name: "Balisabi", logo: "/partners/balisabi-logo.png", className: "max-h-6 sm:max-h-7 max-w-[125px] sm:max-w-[150px]" },
  { name: "The Bowl", logo: "/partners/the-bowl-logo.png", className: "max-h-7 sm:max-h-8 max-w-[80px] sm:max-w-[95px]" },
  { name: "Gili Gili Fast Boat", logo: "/partners/gili-gili-logo.png", className: "max-h-6 sm:max-h-7 max-w-[125px] sm:max-w-[150px]" },
  { name: "Loomie", logo: "/partners/loomie-logo.png", className: "max-h-6 sm:max-h-7 max-w-[125px] sm:max-w-[150px]" },
  { name: "Akua Mediteranian", logo: "/partners/akua-logo.png", className: "max-h-9 sm:max-h-10 max-w-[80px] sm:max-w-[95px]" },
  { name: "Forketta", logo: "/partners/forketta-logo.png", className: "max-h-7 sm:max-h-8 max-w-[95px] sm:max-w-[115px]" },
  { name: "Tiny", logo: "/partners/tiny-logo.png", className: "max-h-10 sm:max-h-12 max-w-[45px] sm:max-w-[55px]" },
  { name: "Mangata", logo: "/partners/mangata-logo.png", className: "max-h-6 sm:max-h-7 max-w-[125px] sm:max-w-[150px]" },
];

/** Brands Visions partners with (bottom running row). */
export const partnerOnlyLogos: PartnerLogo[] = [
  { name: "Mem Bumi", logo: "/partners/membumi-logo.png", className: "max-h-7 sm:max-h-8 max-w-[90px] sm:max-w-[110px]" },
  { name: "Barefoot Ritual", logo: "/partners/barefoot-ritual-logo-bold.png", className: "max-h-8 sm:max-h-9 max-w-[90px] sm:max-w-[110px]" },
  { name: "Sean Royale", logo: "/partners/sean-royale-logo.png", className: "max-h-10 sm:max-h-12 max-w-[60px] sm:max-w-[70px]" },
  { name: "Pley", logo: "/partners/pley-logo.png", className: "max-h-7 sm:max-h-8 max-w-[95px] sm:max-w-[115px]" },
  { name: "Tokkumee", logo: "/partners/tokkumee-logo.png", className: "max-h-10 sm:max-h-12 max-w-[60px] sm:max-w-[70px]" },
];

/** Everyone, clients and partners together. */
export const partnerLogos: PartnerLogo[] = [...clientLogos, ...partnerOnlyLogos];
