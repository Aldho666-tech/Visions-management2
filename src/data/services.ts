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
}

export const serviceCards: ServiceCardItem[] = [
  {
    id: 0,
    step: "01",
    badge: "STRATEGY",
    title: "Partnership Strategy",
    subtitle: "Building the right foundation before every collaboration.",
    desc: "We analyze your brand positioning, target demographics, and market opportunities to define clear partnership objectives.",
    subItems: [
      "Opportunity Mapping",
      "Collaboration Planning",
      "Partnership Roadmap",
      "Brand Synergy Analysis",
    ],
    previousProjects: [
      {
        name: "Balisabi",
        category: "Bali · Modern Apparel & Lifestyle",
        logo: "/partners/balisabi-logo.png",
        tag: "Retail & Hospitality Strategy",
        summary: "Strategic roadmap integrating Balisabi into boutique hotel retail spaces and lifestyle venues across Bali, matching the brand with high-value hospitality environments.",
        scope: [
          "Brand Alignment & Synergy Mapping",
          "Retail Partner Viability Analysis",
          "12-Month Collaboration Roadmap",
          "Audience Fit Evaluation",
        ],
      },
      {
        name: "Mangata",
        category: "Bali · Sustainable Resortwear",
        logo: "/partners/mangata-logo.png",
        tag: "Co-Branding Strategy",
        summary: "Brand partnership architecture connecting sustainable resortwear collections with boutique eco-retreats and wellness destinations.",
        scope: [
          "Co-Branding Strategy",
          "Target Destination Matching",
          "Partnership Framework Design",
          "Brand Positioning Blueprint",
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
    badge: "DEVELOPMENT",
    title: "Partnership Development",
    subtitle: "Connecting your business with key partners across Bali.",
    desc: "We source, evaluate, and negotiate strategic partnerships with high-converting villas, F&B hubs, and lifestyle brands.",
    subItems: [
      "Partner Sourcing & Vetting",
      "Business Matchmaking",
      "Terms Negotiation",
      "Community Partnerships",
    ],
    previousProjects: [
      {
        name: "Forketta",
        category: "Seminyak · Italian Dining Experience",
        logo: "/partners/forketta-logo.png",
        tag: "Villa Dining & Concierge Partnerships",
        summary: "B2B hospitality partnerships connecting Forketta with luxury villas across Seminyak, providing guests with exclusive dining privileges and seamless in-villa recommendations.",
        scope: [
          "Villa Host & Concierge Matchmaking",
          "Curated Guest Dining Vouchers",
          "Terms & Commission Structuring",
          "Partner Venue Alignment",
        ],
      },
      {
        name: "Jade Villa One",
        category: "Sanur · Luxury Private Villa",
        logo: "/partners/jade-villa-one-logo.png",
        tag: "Guest Experience & Vendor Sourcing",
        summary: "Curating vetted local experiences for Jade Villa One guests in Sanur, from private chefs and wellness sessions to boat excursions, elevating the overall guest stay.",
        scope: [
          "Partner Sourcing & Vetting",
          "In-Villa Service Integration",
          "Vendor Contract & Quality Standards",
          "Concierge Referral Loop",
        ],
      },
      {
        name: "Akua Mediterranean",
        category: "Jimbaran · Beachfront Dining & Lounge",
        logo: "/partners/akua-logo.png",
        tag: "Hospitality & Event Collaborations",
        summary: "Strategic matchmaking establishing Akua as a preferred sunset dining destination for boutique villa guests and private island tours.",
        scope: [
          "Villa Partner Outreach",
          "Sunset Group Dining Privileges",
          "Terms Negotiation",
          "Community Gathering Hostings",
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
    badge: "MANAGEMENT",
    title: "Activation & Management",
    subtitle: "Ensuring long-term commercial value and revenue growth.",
    desc: "We manage end-to-end execution, staff coordination, payment reconciliations, and monthly performance reviews.",
    subItems: [
      "Partnership Activation",
      "Monthly Performance Reviews",
      "Payment Reconciliation",
      "Standards Oversight",
    ],
    previousProjects: [
      {
        name: "Loomie",
        category: "Canggu · Artisan Bakery & Cafe",
        logo: "/partners/loomie-logo.png",
        tag: "Daily Operations & Reconciliation",
        summary: "Managing ongoing voucher redemptions, staff operational guidelines, and monthly financial reconciliations between Loomie and partner villa networks.",
        scope: [
          "Voucher Activation & Staff Training",
          "Order & Payment Reconciliation",
          "Monthly Partner Reporting",
          "Service Standards Oversight",
        ],
      },
      {
        name: "Balisabi Network",
        category: "Bali · Lifestyle Brand Collaborations",
        logo: "/partners/balisabi-logo.png",
        tag: "Account & Performance Oversight",
        summary: "Continuous partner oversight, regular performance check-ins, and contract governance across multiple collaborative touchpoints.",
        scope: [
          "Ongoing Account Management",
          "Quarterly Relationship Reviews",
          "Revenue Share Verification",
          "Quality Assurance Checks",
        ],
      },
    ],
    bgClass: "bg-gradient-to-br from-[#1F2220] via-[#171717] to-[#101312]",
    badgeClass: "bg-[#C79B63]/20 text-[#C79B63] border border-[#C79B63]/30",
    borderClass: "border-[#C79B63]/25",
  },
  {
    id: 3,
    step: "04",
    badge: "ECOSYSTEM",
    title: "Multi-Channel Network",
    subtitle: "Ready to scale? We build multi-venue partner networks.",
    desc: "We help you build and manage a network of channels that multiply your reach, revenue, and market dominance.",
    subItems: [
      "Multi-Venue Crosspromotion",
      "VIP Guest Excursion Loops",
      "Ecosystem Revenue Scaling",
      "Exclusive Network Access",
    ],
    previousProjects: [
      {
        name: "Bali Villa Network",
        category: "Seminyak, Sanur & Canggu · Curated Villas",
        logo: "/partners/jade-villa-one-logo.png",
        tag: "Multi-Venue Network",
        summary: "A connected network of private villas sharing trusted guest experience recommendations, giving partner brands direct access to incoming international travelers.",
        scope: [
          "Multi-Villa Cross Promotion",
          "Guest Excursion & Activity Loops",
          "Centralized Admin Coordination",
          "Partner Network Access",
        ],
      },
      {
        name: "Lifestyle & F&B Hub Loop",
        category: "South Bali · Dining & Excursions",
        logo: "/partners/the-bowl-logo.png",
        tag: "Referral Network",
        summary: "Connecting cafes, restaurants, wellness spots, and boat operators into a unified referral loop that benefits both venue partners and visiting guests.",
        scope: [
          "Cross-Venue Promotion",
          "Referral Privileges",
          "Community Activations",
          "Partner Alignment",
        ],
      },
    ],
    bgClass: "bg-gradient-to-br from-[#1C201E] via-[#171717] to-[#0F1211]",
    badgeClass: "bg-[#C79B63]/20 text-[#C79B63] border border-[#C79B63]/30",
    borderClass: "border-[#C79B63]/40",
  },
  {
    id: 4,
    step: "05",
    badge: "DIGITAL",
    title: "Digital Presence",
    subtitle: "Amplifying brand visibility, digital reach, and omnichannel conversion.",
    desc: "We build and manage high-impact digital presence that converts attention into measurable business growth. From bespoke visual content and targeted Meta ads to modern web platforms and strategic creator collaborations, we scale your visibility where it matters.",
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
        category: "Canggu & Seminyak · Healthy Dining & Lifestyle",
        logo: "/partners/the-bowl-logo.png",
        tag: "Digital Presence & Creator Collaborations",
        summary: "Content direction, social media architecture, and local creator partnerships for The Bowl Bali. We aligned community storytelling with everyday dining experiences, driving consistent footfall across their Canggu and Seminyak locations.",
        scope: [
          "Content Production & Social Architecture",
          "Meta Ads & Audience Targeting",
          "Local Creator & KOL Curation",
          "In-Venue Digital Touchpoints",
        ],
      },
      {
        name: "Gili Gili Fast Boat",
        category: "Padangbai & Gili Islands · Fast Boat & Marine Travel",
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
    ],
    bgClass: "bg-gradient-to-br from-[#1F2421] via-[#171717] to-[#121513]",
    badgeClass: "bg-[#C79B63] text-[#171717]",
    borderClass: "border-[#C79B63]/35",
  },
];

/** Client photo shown with each service (same order as serviceCards). */
export const serviceImages = [
  "/images/intro-akua.jpg",
  "/images/card-akua-2.jpg",
  "/images/intro-forketta.jpg",
  "/images/card-akua-3.jpg",
  "/images/card-forketta-1.jpg",
];
