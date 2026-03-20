import type { Post } from "@/types";

const HN_API = "https://hacker-news.firebaseio.com/v0";

interface HNItem {
  id: number;
  title: string;
  url?: string;
  text?: string;
  score: number;
  descendants: number;
  type: string;
}

export async function fetchHackerNewsPosts(limit = 25): Promise<Post[]> {
  // Fetch top story IDs
  const idsRes = await fetch(`${HN_API}/topstories.json`);
  const ids: number[] = await idsRes.json();

  // Fetch top N items in parallel (strictly max 40 to avoid Cloudflare 50 subrequest limit constraint!)
  const topIds = ids.slice(0, Math.min(limit, 30));
  const items = await Promise.all(
    topIds.map((id) =>
      fetch(`${HN_API}/item/${id}.json`).then((r) => r.json() as Promise<HNItem>)
    )
  );

  return items
    .filter((item) => item && item.type === "story" && item.title)
    .slice(0, limit)
    .map((item) => ({
      id: `hn-${item.id}`,
      source: "hackernews" as const,
      sourceName: "Hacker News",
      title: item.title,
      summary: item.text
        ? item.text.replace(/<[^>]+>/g, "").slice(0, 200).trim() + "…"
        : "No preview available. Click to read on Hacker News.",
      url: item.url ?? `https://news.ycombinator.com/item?id=${item.id}`,
      fetchedAt: new Date().toISOString(),
      score: item.score,
      commentCount: item.descendants,
    }));
}
