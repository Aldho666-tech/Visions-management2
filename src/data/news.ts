/**
 * News articles and events for the News & Events page.
 * Photos are stock photos from Unsplash (free licence), not AI-generated.
 * To add an article: add an entry to `articles`. To add an event: add an entry to `events`
 * (date as YYYY-MM-DD; past events are shown under "Past events" automatically).
 */

export const WHATSAPP_NUMBER = "6288231319267";

export const waLink = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string };

export interface Article {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  imageCredit: string;
  body: ArticleBlock[];
}

export const articles: Article[] = [
  {
    slug: "5-ways-to-increase-your-business-revenue",
    category: "News",
    title: "5 Ways to Increase Your Business Revenue",
    excerpt:
      "Running a business means constantly looking for ways to grow. More customers, better sales, stronger brand recognition — these are all part of the picture.",
    image: "https://images.unsplash.com/photo-1742764915162-20349ae0638f?auto=format&fit=crop&q=80&w=1600",
    imageCredit: "Photo: Caroline Badran / Unsplash",
    body: [
      { type: "p", text: "Running a business means constantly looking for ways to grow. More customers, better sales, stronger brand recognition — these are all part of the picture. But growth doesn't always have to come from doing more of the same." },
      { type: "p", text: "Sometimes, the opportunity is already there. It might be an audience you haven't reached, a business you haven't collaborated with, or customers who simply need a better reason to come back." },
      { type: "p", text: "If you're looking for ways to bring more revenue into your business, here are five areas worth paying attention to." },
      { type: "h2", text: "1. Make Your Business Easier to Find Online" },
      { type: "p", text: "Think about the last time you discovered a new restaurant, café, or shop. Chances are, you came across it on Instagram, Google, or through someone's recommendation. That's how people find businesses today. Before making a visit or placing an order, they often want to see what a place looks like, what it offers, and what other people are saying about it." },
      { type: "p", text: "This is where your digital presence comes in. A well-maintained Instagram account, updated Google Business Profile, and a website with clear information can make a real difference." },
      { type: "p", text: "You don't need an elaborate content strategy to get started. Share what happens behind the scenes, introduce your products, highlight customer experiences, and make sure people know where to find you. The easier it is for people to discover and understand your business, the easier it becomes for them to take the next step." },
      { type: "h2", text: "2. Get Closer to the Right Communities" },
      { type: "p", text: "Your potential customers might already be gathering somewhere. They could be part of a running club, a yoga group, a local creative community, or even a network of business owners. Instead of always trying to reach new audiences through advertising, why not connect with communities that already share an interest in what you offer?" },
      { type: "p", text: "A cafe, for example, could invite a local running club for a post-run breakfast. A wellness centre might work with a yoga community to introduce its treatments. A fashion store could join forces with a local creative group for a weekend gathering. These connections create a more personal way for people to discover your business. And when the collaboration feels relevant to the community, the introduction doesn't have to feel like an advertisement." },
      { type: "h2", text: "3. Let Other Businesses Help You Grow" },
      { type: "p", text: "Not every business has to compete for attention. Sometimes, working together can bring better results for everyone involved. This is where cross-marketing comes in. The idea is simple: two businesses promote each other to their existing audiences, creating more exposure without having to build an entirely new audience from scratch." },
      { type: "p", text: "Imagine a boutique hotel recommending a nearby restaurant to its guests, while the restaurant offers a special dining benefit for hotel visitors. Or a beauty salon teaming up with a fashion boutique to offer exclusive promotions to their customers. The possibilities are quite broad. It could be a shared campaign, a special package, discount vouchers, or simply introducing each other's businesses on social media. The important part is finding a partner whose audience makes sense for your business. A good collaboration should feel like a natural connection, not just two brands exchanging promotional posts." },
      { type: "h2", text: "4. Give Customers a Reason to Come Back" },
      { type: "p", text: "Getting someone to make their first purchase is one thing. Giving them a reason to return is another. Think about the businesses you personally visit more than once. Maybe it's the friendly service, a product you genuinely enjoy, or the little things that make you feel appreciated." },
      { type: "p", text: "Businesses can create similar reasons for their own customers to return. A simple loyalty card, exclusive offers for regular customers, membership packages, or personalised promotions can help keep people engaged. For a restaurant, this could mean a reward after several visits. For a spa, it might be a treatment package that encourages guests to book their next appointment. Retail businesses could offer early access to new collections for returning customers. It's easy to get caught up in attracting new customers, but the people who already know and enjoy your business are worth looking after too." },
      { type: "h2", text: "5. Give People a Reason to Visit Through Events" },
      { type: "p", text: "Sometimes, a good event can bring a completely different kind of energy to your business. A restaurant doesn't always have to rely on its regular dining service to attract visitors. It could host a weekend pop-up market, a product launch, a live music evening, or a small networking gathering. The same idea applies to retail stores, wellness spaces, and other businesses. Events give people something new to experience while introducing your business to audiences who might not have visited otherwise. There's also room to create additional sales opportunities through event tickets, special menus, product booths, or exclusive offers available only during the event. And don't overlook what happens after the event. Photos, videos, guest recommendations, and social media mentions can keep your business visible even after everyone has gone home." },
      { type: "h2", text: "Growth Can Start with a Simple Idea" },
      { type: "p", text: "Growing your business doesn't always mean opening another branch, increasing your advertising budget, or launching something entirely new. Sometimes, it's about making better use of what you already have: your existing customers, your online presence, your space, and the people around your business." },
      { type: "p", text: "A new collaboration, a community connection, or even a small event could introduce your brand to the right audience and lead to opportunities you hadn't considered before. At Visions Management, we believe that business growth often happens through the connections we make and the opportunities we create together. If you are interested to be our partner, please send message to our WhatsApp." },
    ],
  },
];

export interface EventItem {
  slug: string;
  category: string;
  title: string;
  hosts: string;
  /** YYYY-MM-DD */
  date: string;
  time: string;
  description: string;
  expect: string[];
  image: string;
  imageCredit: string;
}

export const events: EventItem[] = [
  {
    slug: "fun-shrinky",
    category: "Workshop",
    title: "Fun Shrinky",
    hosts: "Tiny Cafe x Pley",
    date: "2026-12-20",
    time: "4:00 PM – 6:00 PM",
    description:
      "Get creative with Fun Shrinky, a hands-on workshop where you can design, color, and turn your artwork into cute, durable accessories using shrink plastic. A fun and easy activity for kids and adults alike!",
    expect: [
      "A guided shrinky art workshop",
      "Design and create your own keychain, charms, or accessories",
      "All materials and kits provided",
      "Suitable for kids (6+), teens, and adults",
    ],
    image: "https://images.unsplash.com/photo-1759493946930-150aee20977c?auto=format&fit=crop&q=80&w=1200",
    imageCredit: "Photo: Unsplash",
  },
  {
    slug: "pottery-painting",
    category: "Workshop",
    title: "Pottery Painting",
    hosts: "Tiny Cafe x Membumi Project",
    date: "2026-12-26",
    time: "4:00 PM – 6:00 PM",
    description:
      "Spend your Saturday afternoon getting creative with a pottery painting session at Tiny Cafe, in collaboration with Membumi Project.",
    expect: [
      "A guided pottery painting session",
      "A selection of pottery pieces to personalise",
      "All painting materials and kits provided",
      "A relaxed and creative afternoon for adults",
    ],
    image: "https://images.unsplash.com/photo-1772485719348-761b3c608eef?auto=format&fit=crop&q=80&w=1200",
    imageCredit: "Photo: Unsplash",
  },
  {
    slug: "yoga-and-journaling",
    category: "Wellness",
    title: "Yoga & Journaling",
    hosts: "Tiny Cafe x Barefoot Ritual",
    date: "2026-12-27",
    time: "9:00 AM – 11:00 AM",
    description:
      "Start your Sunday morning with a little movement and time for yourself. Join Tiny Cafe and Barefoot Ritual for a yoga session, followed by a journaling activity to reflect, recharge, and enjoy a slower start to your day.",
    expect: [
      "A guided morning yoga session at the terrace area",
      "A journaling session after yoga",
      "Journaling kit provided",
      "A complimentary goodie bag for every participant",
    ],
    image: "https://images.unsplash.com/photo-1517363898874-737b62a7db91?auto=format&fit=crop&q=80&w=1200",
    imageCredit: "Photo: Unsplash",
  },
];

/** "Saturday, 26 December 2026" */
export function formatEventDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** "December 2026" */
export function formatEventMonth(iso: string) {
  const [y, m] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}
