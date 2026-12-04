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
    // DUMMY: replace with the Christmas video + brochure/design files
    media: [
      dummy("Christmas video", "video"),
      dummy("Brochure design"),
      dummy("Brochure design"),
      dummy("Design", "image", "landscape"),
    ],
  },
  {
    name: "The Bowl",
    logo: "/partners/the-bowl-logo.png",
    categories: ["Branding", "Social Media Management", "Partnership", "Menu Design"],
    // DUMMY entries at the end: replace with branding + menu design files
    media: [
      { type: "video", src: "/projects/the-bowl/the-bowl-reel-1.mp4", poster: "/projects/the-bowl/poster-1.jpg" },
      { type: "video", src: "/projects/the-bowl/the-bowl-reel-2.mp4", poster: "/projects/the-bowl/poster-2.jpg" },
      { type: "video", src: "/projects/the-bowl/the-bowl-reel-3.mp4", poster: "/projects/the-bowl/poster-3.jpg" },
      { type: "video", src: "/projects/the-bowl/the-bowl-reel-4.mp4", poster: "/projects/the-bowl/poster-4.jpg" },
      dummy("Branding", "image", "landscape"),
      dummy("Menu design"),
    ],
  },
  {
    name: "Gili Gili Fast Boat",
    logo: "/partners/gili-gili-logo.png",
    categories: ["Social Media Management", "Meta & Google Ads Management"],
    // DUMMY: replace with social media + ads work
    media: [
      dummy("Social media post"),
      dummy("Social media post"),
      dummy("Meta / Google ad", "image", "landscape"),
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
    // kept to a few photos on purpose (client request)
    media: [
      { type: "image", src: "/projects/forketta/forketta-1.jpg" },
      { type: "image", src: "/projects/forketta/forketta-2.jpg" },
      { type: "image", src: "/projects/forketta/forketta-3.jpg", shape: "landscape" },
    ],
  },
  {
    name: "Akua Mediterranean",
    logo: "/partners/akua-logo.png",
    categories: ["Content Producing", "Menu Photoshoot"],
    // kept to a few photos on purpose (client request)
    media: [
      { type: "image", src: "/projects/akua/akua-1.jpg" },
      { type: "image", src: "/projects/akua/akua-3.jpg" },
      { type: "image", src: "/projects/akua/akua-4.jpg", shape: "landscape" },
    ],
  },
  {
    name: "Loomie",
    logo: "/partners/loomie-logo.png",
    categories: ["Branding"],
    // DUMMY: replace with branding files
    media: [dummy("Logo & branding", "image", "landscape"), dummy("Brand application")],
  },
  {
    name: "Mangata Residence",
    logo: "/partners/mangata-logo.png",
    categories: ["Social Media Management"],
    // DUMMY: replace with social media work
    media: [dummy("Social media post"), dummy("Social media reel", "video"), dummy("Social media post")],
  },
];
