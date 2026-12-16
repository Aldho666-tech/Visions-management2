import NewsPageContent from "./NewsPageContent";

// News & Events: two tabs. /news shows News, /news?tab=events opens Events.
export default async function NewsPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const { tab } = await searchParams;
  return <NewsPageContent initialTab={tab === "events" ? "events" : "news"} />;
}
