import type { PreviousProjectItem } from "@/components/Modals/PreviousProjectModal";

export interface ServiceCardItem {
  id: number;
  step: string;
  badge: string;
  title: string;
  subtitle: string;
  desc: string;
  subItems: string[];
  previousProjects: PreviousProjectItem[];
  bgClass: string;
  badgeClass: string;
  borderClass: string;
  /** Hidden from the site for now; set to false (or remove) to show it again. */
  hidden?: boolean;
}

export const serviceCards: ServiceCardItem[] = [
  {
    id: 0,
    step: "01",
    badge: "BRANDING",
    title: "Branding",
    subtitle: "Distinctive brand identities built on clear positioning.",
    desc: "Building distinctive brand identities through strategic positioning and thoughtful visual design. We help businesses define their brand character, communicate their values, and create a consistent identity across customer touchpoints.",
    subItems: [
      "Brand Strategy & Positioning",
      "Brand Identity Development",
      "Logo & Visual Identity System",
      "Marketing Collateral Design",
      "Packaging Design",
      "Brand Guidelines",
    ],
    previousProjects: [
      {
        name: "Loomie",
        category: "Bali · Family Clothing Brand",
        logo: "/partners/loomie-logo.png",
        tag: "Brand Identity",
        summary: "Brand identity for Loomie, from defining the brand's character and positioning to the logo and visual identity used across its touchpoints.",
        scope: [
          "Brand Strategy & Positioning",
          "Logo & Visual Identity System",
          "Brand Guidelines",
        ],
      },
      {
        name: "The Bowl",
        category: "Bingin, Bali · Healthy Dining & Lifestyle",
        logo: "/partners/the-bowl-logo.png",
        tag: "Branding & Menu Design",
        summary: "Branding and menu design for The Bowl Bali, keeping one consistent identity across every customer touchpoint.",
        scope: [
          "Brand Identity Development",
          "Menu Design",
          "Marketing Collateral Design",
        ],
      },
    ],
    bgClass: "bg-gradient-to-br from-[#1E2421] via-[#171717] to-[#121413]",
    badgeClass: "bg-[#C79B63] text-[#171717]",
    borderClass: "border-[#C79B63]/30",
  },
  {
    id: 1,
    step: "02",
    badge: "PARTNERSHIP",
    title: "Partnership Management",
    subtitle: "Business and community partnerships that create mutual value.",
    desc: "Developing meaningful business and community partnerships that create mutual value and new opportunities for growth. We connect brands with relevant businesses, communities, and organizations through strategic collaborations, activations, and relationship management.",
    subItems: [
      "Partnership Strategy & Opportunity Mapping",
      "Potential Partner Research & Identification",
      "Partnership Outreach & Communication",
      "Collaboration Concept & Proposal Development",
      "Partnership Negotiation & Coordination",
      "Business & Community Collaboration Facilitation",
      "Partnership Activation & Relationship Management",
    ],
    previousProjects: [
      {
        name: "Tiny Cafe Bali",
        category: "Canggu, Bali · Café & Dining",
        logo: "/partners/tiny-logo.png",
        tag: "Partnership & Event Management",
        summary: "Partnership management for Tiny Cafe Bali, connecting the café with relevant local businesses and communities through collaborations and events.",
        scope: [
          "Potential Partner Research & Identification",
          "Partnership Outreach & Communication",
          "Collaboration Concept Development",
          "Event & Activation Coordination",
        ],
      },
      {
        name: "Gili Gili Fast Boat",
        category: "Kuta, Bali · Fast Boat & Marine Travel",
        logo: "/partners/gili-gili-logo.png",
        tag: "Partner Network & Referrals",
        summary: "Building partner relationships for Gili Gili Fast Boat with villas and concierges across Bali, turning them into a steady referral channel for sea crossings.",
        scope: [
          "Partnership Opportunity Mapping",
          "Villa & Concierge Outreach",
          "Referral Collaboration Setup",
          "Relationship Management",
        ],
      },
    ],
    bgClass: "bg-gradient-to-br from-[#202020] via-[#171717] to-[#111111]",
    badgeClass: "bg-white/10 text-white border border-white/20",
    borderClass: "border-white/10",
  },
  {
    id: 2,
    step: "03",
    badge: "DIGITAL",
    title: "Digital Presence",
    subtitle: "Consistent digital identity across relevant channels.",
    desc: "Strengthening brand visibility and digital communication through strategic online presence, content planning, and platform management. We help businesses build a consistent digital identity and connect with their audience across relevant channels.",
    subItems: [
      "Content Production",
      "Social Media Management",
      "Meta Ads Management",
      "Website Development",
      "KOL Management",
      "Partnership Support",
    ],
    previousProjects: [
      {
        name: "The Bowl",
        category: "Bingin, Bali · Healthy Dining & Lifestyle",
        logo: "/partners/the-bowl-logo.png",
        tag: "Digital Presence & Creator Collaborations",
        summary: "Content direction, social media architecture, and local creator partnerships for The Bowl Bali. We aligned community storytelling with everyday dining experiences, driving consistent footfall to The Bowl in Bingin.",
        scope: [
          "Content Production & Social Architecture",
          "Meta Ads & Audience Targeting",
          "Local Creator & KOL Curation",
          "In-Venue Digital Touchpoints",
        ],
      },
      {
        name: "Gili Gili Fast Boat",
        category: "Kuta, Bali · Fast Boat & Marine Travel",
        logo: "/partners/gili-gili-logo.png",
        tag: "Digital Channels & Web Experience",
        summary: "Digital channel structuring and direct booking touchpoints for premier sea crossings between Bali, Lombok, and the Gili Islands. We connected online traveler discovery with partner villa concierges across Bali.",
        scope: [
          "Website Experience & Channel Architecture",
          "Content Production & Visual Assets",
          "Targeted Meta Campaigns",
          "Partner Concierge Digital Referral Loop",
        ],
      },
      {
        name: "Mangata Residence",
        category: "Sanur, Bali · Residence & Stays",
        logo: "/partners/mangata-logo.png",
        tag: "Social Media Management",
        summary: "Day-to-day social media management for Mangata Residence, keeping the residence's feed consistent, on-brand, and active for future guests.",
        scope: [
          "Social Media Management",
          "Content Planning & Scheduling",
          "Feed & Story Curation",
          "Community Engagement",
        ],
      },
    ],
    bgClass: "bg-gradient-to-br from-[#1F2421] via-[#171717] to-[#121513]",
    badgeClass: "bg-[#C79B63] text-[#171717]",
    borderClass: "border-[#C79B63]/35",
  },
  {
    id: 3,
    step: "04",
    badge: "CONTENT",
    title: "Content Production",
    subtitle: "Purposeful visual content for digital platforms and ads.",
    desc: "Creating purposeful visual content that showcases products, communicates brand stories, and supports marketing objectives. From product photography to promotional videos, we produce content tailored for digital platforms and advertising needs.",
    subItems: [
      "Product Photography for Online Platforms",
      "Promotional Video Editing for Advertising",
      "Company Profile Video Production",
    ],
    previousProjects: [
      {
        name: "Akua Mediterranean",
        category: "South Kuta, Bali · Beachfront Dining & Lounge",
        logo: "/partners/akua-logo.png",
        tag: "Content Production & Menu Photoshoot",
        summary: "Content production and menu photoshoots for Akua Mediterranean, capturing its beachfront dining for social media and promotions.",
        scope: [
          "Menu & Product Photography",
          "Promotional Video Editing",
          "Social Media Content",
        ],
      },
      {
        name: "Forketta",
        category: "Sanur, Bali · Italian Dining Experience",
        logo: "/partners/forketta-logo.png",
        tag: "Content Production & Menu Photoshoot",
        summary: "Content production and menu photoshoots for Forketta, showing its dishes and dining experience for online platforms.",
        scope: [
          "Menu & Product Photography",
          "Promotional Video Editing",
          "Social Media Content",
        ],
      },
      {
        name: "Tiny Cafe Bali",
        category: "Canggu, Bali · Café & Dining",
        logo: "/partners/tiny-logo.png",
        tag: "Content Production",
        summary: "Reels and video content for Tiny Cafe Bali, made for its social media and promotions.",
        scope: [
          "Short-Form Video Production",
          "Promotional Video Editing",
          "Social Media Content",
        ],
      },
      {
        name: "Balisabi",
        category: "Sanur & Ungasan, Bali · Poké Bowl Bar",
        logo: "/partners/balisabi-logo.png",
        tag: "Video & Design",
        summary: "Christmas video production and printed design, such as brochures, for Balisabi.",
        scope: [
          "Promotional Video Production",
          "Brochure & Print Design",
        ],
      },
    ],
    bgClass: "bg-gradient-to-br from-[#1C201E] via-[#171717] to-[#0F1211]",
    badgeClass: "bg-[#C79B63]/20 text-[#C79B63] border border-[#C79B63]/30",
    borderClass: "border-[#C79B63]/40",
  },
];

/** Services currently shown on the site. */
export const visibleServiceCards: ServiceCardItem[] = serviceCards.filter((c) => !c.hidden);

/** Client photo shown with each service (same order as serviceCards). */
export const serviceImages = [
  "/images/card-branding-the-bowl.jpg",
  "/images/card-partnership-membumi.jpg",
  "/images/intro-forketta.jpg",
  "/images/card-forketta-1.jpg",
  "/images/card-forketta-1.jpg",
];
