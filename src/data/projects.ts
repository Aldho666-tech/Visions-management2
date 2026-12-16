/**
 * Previous projects shown on the Services page.
 * To add work later: drop the file in /public/projects/<client>/ and add an
 * entry to that client's `media` list. Clients with an empty list still show
 * their name, logo and categories.
 */

export type ProjectMedia =
  | { type: "video"; src: string; poster: string; title?: string; shape?: "portrait" | "landscape" }
  | { type: "image"; src: string; title?: string; shape?: "portrait" | "landscape" }
  /** DUMMY tile until the real file arrives: replace with a "video" or "image" entry */
  | { type: "placeholder"; label: string; kind: "video" | "image"; shape?: "portrait" | "landscape" };

const dummy = (label: string, kind: "video" | "image" = "image", shape?: "portrait" | "landscape"): ProjectMedia => ({
  type: "placeholder",
  label,
  kind,
  shape,
});

export interface ClientProject {
  name: string;
  logo: string;
  categories: string[];
  media: ProjectMedia[];
}

export const clientProjects: ClientProject[] = [
  {
    name: "Balisabi",
    logo: "/partners/balisabi-logo.png",
    categories: ["Content Producing", "Design"],
    media: [
      { type: "video", src: "/projects/balisabi/balisabi-christmas.mp4", poster: "/projects/balisabi/poster-christmas.jpg" },
      { type: "image", src: "/projects/balisabi/balisabi-staff.jpg" },
      { type: "image", src: "/projects/balisabi/balisabi-2.jpg", shape: "landscape" },
      { type: "image", src: "/projects/balisabi/balisabi-guest.jpg" },
      { type: "image", src: "/projects/balisabi/balisabi-team.jpg" },
      { type: "image", src: "/projects/balisabi/balisabi-1.jpg" },
      { type: "image", src: "/projects/balisabi/balisabi-guests.jpg" },
      { type: "image", src: "/projects/balisabi/balisabi-4.jpg", shape: "landscape" },
      { type: "image", src: "/projects/balisabi/balisabi-open.jpg" },
    ],
  },
  {
    name: "The Bowl",
    logo: "/partners/the-bowl-logo.png",
    categories: ["Branding", "Social Media Management", "Partnership", "Menu Design"],
    media: [
      { type: "video", src: "/projects/the-bowl/the-bowl-reel-1.mp4", poster: "/projects/the-bowl/poster-1.jpg" },
      { type: "video", src: "/projects/the-bowl/the-bowl-reel-2.mp4", poster: "/projects/the-bowl/poster-2.jpg" },
      { type: "video", src: "/projects/the-bowl/the-bowl-sneak-peek.mp4", poster: "/projects/the-bowl/poster-sneak-peek.jpg", shape: "landscape" },
      { type: "video", src: "/projects/the-bowl/the-bowl-skate-vinyl.mp4", poster: "/projects/the-bowl/poster-skate-vinyl.jpg" },
      { type: "video", src: "/projects/the-bowl/the-bowl-menu.mp4", poster: "/projects/the-bowl/poster-menu.jpg" },
      { type: "video", src: "/projects/the-bowl/the-bowl-open.mp4", poster: "/projects/the-bowl/poster-open.jpg" },
      // Branding: public pages of the Graphic Standard Manual only
      { type: "image", src: "/projects/the-bowl/the-bowl-brand-1.jpg", shape: "landscape" },
      { type: "image", src: "/projects/the-bowl/the-bowl-brand-2.jpg", shape: "landscape" },
      { type: "image", src: "/projects/the-bowl/the-bowl-brand-3.jpg", shape: "landscape" },
      { type: "image", src: "/projects/the-bowl/the-bowl-brand-4.jpg", shape: "landscape" },
      { type: "image", src: "/projects/the-bowl/the-bowl-brand-5.jpg", shape: "landscape" },
      { type: "image", src: "/projects/the-bowl/the-bowl-brand-6.jpg", shape: "landscape" },
    ],
  },
  {
    name: "Gili Gili Fast Boat",
    logo: "/partners/gili-gili-logo.png",
    categories: ["Social Media Management", "Meta & Google Ads Management"],
    media: [
      { type: "video", src: "/projects/gili-gili/gili-reel-1.mp4", poster: "/projects/gili-gili/poster-1.jpg" },
      { type: "video", src: "/projects/gili-gili/gili-reel-2.mp4", poster: "/projects/gili-gili/poster-2.jpg" },
      { type: "video", src: "/projects/gili-gili/gili-reel-3.mp4", poster: "/projects/gili-gili/poster-3.jpg" },
      { type: "video", src: "/projects/gili-gili/gili-reel-4.mp4", poster: "/projects/gili-gili/poster-4.jpg" },
      { type: "video", src: "/projects/gili-gili/gili-reel-5.mp4", poster: "/projects/gili-gili/poster-5.jpg" },
    ],
  },
  {
    name: "Tiny Cafe Bali",
    logo: "/partners/tiny-logo.png",
    categories: ["Content Producing", "Partnership Management", "Event Management"],
    media: [
      { type: "video", src: "/projects/tiny/tiny-reel-1.mp4", poster: "/projects/tiny/poster-1.jpg" },
      { type: "video", src: "/projects/tiny/tiny-reel-2.mp4", poster: "/projects/tiny/poster-2.jpg" },
      {
        type: "video",
        src: "/projects/tiny/tiny-landscape.mp4",
        poster: "/projects/tiny/poster-landscape.jpg",
        shape: "landscape",
      },
    ],
  },
  {
    name: "Forketta",
    logo: "/partners/forketta-logo.png",
    categories: ["Content Producing", "Menu Photoshoot"],
    media: [
      { type: "image", src: "/projects/forketta/forketta-1.jpg" },
      { type: "image", src: "/projects/forketta/forketta-2.jpg" },
      { type: "image", src: "/projects/forketta/forketta-3.jpg", shape: "landscape" },
      { type: "image", src: "/projects/forketta/forketta-5.jpg" },
      { type: "image", src: "/projects/forketta/forketta-4.jpg", shape: "landscape" },
      { type: "image", src: "/projects/forketta/forketta-6.jpg", shape: "landscape" },
    ],
  },
  {
    name: "Akua Mediterranean",
    logo: "/partners/akua-logo.png",
    categories: ["Content Producing", "Menu Photoshoot"],
    media: [
      { type: "image", src: "/projects/akua/akua-1.jpg" },
      { type: "image", src: "/projects/akua/akua-2.jpg" },
      { type: "image", src: "/projects/akua/akua-4.jpg", shape: "landscape" },
      { type: "image", src: "/projects/akua/akua-3.jpg" },
      { type: "image", src: "/projects/akua/akua-6.jpg" },
      { type: "image", src: "/projects/akua/akua-5.jpg", shape: "landscape" },
    ],
  },
  {
    name: "Loomie",
    logo: "/partners/loomie-logo.png",
    categories: ["Branding"],
    // Public pages of the brand guideline only (logo, colours, packaging mockups)
    media: [
      { type: "image", src: "/projects/loomie/loomie-1.jpg", shape: "landscape" },
      { type: "image", src: "/projects/loomie/loomie-2.jpg", shape: "landscape" },
      { type: "image", src: "/projects/loomie/loomie-3.jpg", shape: "landscape" },
      { type: "image", src: "/projects/loomie/loomie-4.jpg", shape: "landscape" },
      { type: "image", src: "/projects/loomie/loomie-5.jpg", shape: "landscape" },
    ],
  },
  {
    name: "Mangata Residence",
    logo: "/partners/mangata-logo.png",
    categories: ["Social Media Management"],
    media: [
      { type: "video", src: "/projects/mangata/mangata-reel-1.mp4", poster: "/projects/mangata/poster-1.jpg" },
      { type: "video", src: "/projects/mangata/mangata-reel-2.mp4", poster: "/projects/mangata/poster-2.jpg" },
      { type: "video", src: "/projects/mangata/mangata-reel-3.mp4", poster: "/projects/mangata/poster-3.jpg" },
      { type: "video", src: "/projects/mangata/mangata-reel-4.mp4", poster: "/projects/mangata/poster-4.jpg" },
    ],
  },
];
