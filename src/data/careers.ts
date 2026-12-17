/**
 * Open positions for the Careers page (copy from Rivora / Ezra, 17 Dec 2026).
 * To add a role: add an entry to `jobs`. To close a role: remove it (or set `open: false`).
 */

export const CAREERS_EMAIL = "hello@visionsmanagement.id";

export interface Job {
  slug: string;
  title: string;
  /** short label on the card, e.g. "Internship", "Freelance" */
  type: string;
  /** label inside the details, e.g. "Internship Opportunity" */
  typeLong: string;
  location: string;
  /** e.g. "Internship Allowance" or "IDR 500,000 per day (7 hours)" */
  pay?: string;
  /** show the pay on the card as a highlighted line */
  payOnCard?: boolean;
  /** one or two lines for the card */
  cardSummary: string;
  about: string;
  doing: string[];
  lookingFor: string[];
  /** internships: show the "Career Opportunity" note */
  careerOpportunity?: boolean;
  open?: boolean;
}

export const jobs: Job[] = [
  {
    slug: "social-media-intern",
    title: "Social Media Intern",
    type: "Internship",
    typeLong: "Internship Opportunity",
    location: "Bali, Indonesia (Hybrid)",
    pay: "Internship Allowance",
    cardSummary:
      "Support our team in creating content, managing social media, and exploring fresh ideas for different brands.",
    about:
      "We're looking for a creative Social Media Intern to support content creation and social media management for various brands. Open to university students and fresh graduates looking to gain experience and build their portfolios.",
    doing: [
      "Assist with content planning and copywriting.",
      "Manage and schedule social media content.",
      "Support Instagram and TikTok activities.",
      "Monitor trends and content performance.",
    ],
    lookingFor: [
      "University students or fresh graduates.",
      "Interested in social media and digital marketing.",
      "Familiar with Canva and social media platforms.",
      "Creative, organized, and eager to learn.",
    ],
    careerOpportunity: true,
  },
  {
    slug: "photography-intern",
    title: "Photography Intern",
    type: "Internship",
    typeLong: "Internship Opportunity",
    location: "Bali, Indonesia (On-site)",
    pay: "Internship Allowance",
    cardSummary:
      "Assist in photo production, capture visual content for various brands, and develop your photography skills through real projects.",
    about:
      "We're looking for a Photography Intern to capture visual content for various brands. A great opportunity for students and fresh graduates to develop their photography skills through real projects.",
    doing: [
      "Assist with photo shoots and content production.",
      "Capture product, food, and lifestyle photography.",
      "Prepare and organize photography equipment.",
      "Edit and organize photo collections.",
    ],
    lookingFor: [
      "University students or fresh graduates.",
      "Basic photography and composition skills.",
      "Familiar with Lightroom or Photoshop is a plus.",
      "Creative, detail-oriented, and willing to learn.",
    ],
    careerOpportunity: true,
  },
  {
    slug: "freelance-production-team",
    title: "Freelance Production Team",
    type: "Freelance",
    typeLong: "Freelance",
    location: "Bali, Indonesia (On-site)",
    pay: "IDR 500,000 per day (7 hours)",
    payOnCard: true,
    cardSummary:
      "Responsible for photo and video production, from shooting to delivering final content based on the creative brief.",
    about:
      "We're looking for a creative Production Team member to handle photo and video shoots for our brand projects, from preparation to final content delivery.",
    doing: [
      "Handle photo and video shoots.",
      "Prepare cameras and production equipment.",
      "Capture content based on creative briefs.",
      "Assist with basic photo and video editing.",
    ],
    lookingFor: [
      "Experience in photography and videography.",
      "Familiar with camera equipment and lighting.",
      "Basic editing skills.",
      "Creative, reliable, and detail-oriented.",
      "Portfolio required.",
    ],
  },
];
