/**
 * Open positions for the Careers page.
 * To add a role: add an entry to `jobs`. To close a role: remove it (or set `open: false`).
 * The page shows "Open positions (n)" and the filters from this list automatically.
 */

export const CAREERS_EMAIL = "hello@visionsmanagement.id";

export interface Job {
  slug: string;
  title: string;
  /** e.g. Full-time, Part-time, Freelance, Internship */
  type: string;
  location: string;
  /** e.g. "Starting from 5 million IDR" or "By project" */
  compensation?: string;
  /** YYYY-MM-DD */
  posted: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  open?: boolean;
}

// DRAFT roles: confirm or replace with Visions Management's real openings before publishing.
export const jobs: Job[] = [
  {
    slug: "social-media-specialist",
    title: "Social Media Specialist",
    type: "Full-time",
    location: "Bali, Indonesia (On-site)",
    posted: "2026-12-17",
    summary:
      "Plan, publish and grow Instagram and TikTok accounts for hospitality and lifestyle brands across Bali, from content calendars to monthly reporting.",
    responsibilities: [
      "Build monthly content calendars for several client accounts",
      "Write captions and coordinate shoots with the content team",
      "Publish, engage with the community and track performance",
      "Prepare monthly reports with clear next steps",
    ],
    requirements: [
      "1+ year managing social media for brands",
      "Strong written English; Bahasa Indonesia is a plus",
      "Good eye for visuals and current trends",
      "Based in Bali or willing to relocate",
    ],
  },
  {
    slug: "content-creator-videographer",
    title: "Content Creator & Videographer",
    type: "Freelance",
    location: "Bali, Indonesia (On-site)",
    compensation: "By project",
    posted: "2026-12-17",
    summary:
      "Shoot and edit reels, menu photography and event coverage for restaurants, cafés and lifestyle brands across Bali.",
    responsibilities: [
      "Shoot photo and short-form video on location",
      "Edit reels for Instagram and TikTok",
      "Cover partner events and community activations",
      "Deliver files on time, organised and ready to post",
    ],
    requirements: [
      "Portfolio of food, hospitality or lifestyle content",
      "Own camera gear and editing software",
      "Comfortable directing talent and staff on set",
      "Available for weekend shoots",
    ],
  },
  {
    slug: "partnership-executive",
    title: "Partnership Executive",
    type: "Full-time",
    location: "Bali, Indonesia (Hybrid)",
    posted: "2026-12-17",
    summary:
      "Find the right partners for our clients and keep every collaboration running smoothly, from first outreach to event day.",
    responsibilities: [
      "Research and reach out to potential partners and communities",
      "Develop collaboration and event concepts with clients",
      "Coordinate partners, timelines and on-site activations",
      "Keep relationships warm and report on results",
    ],
    requirements: [
      "Experience in partnerships, events, sales or account management",
      "Confident communicator in English and Bahasa Indonesia",
      "Well connected in Bali's hospitality or creative scene is a plus",
      "Organised and comfortable juggling several projects",
    ],
  },
];

/** "17 Dec 2026" */
export function formatPosted(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
