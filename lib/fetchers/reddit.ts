import type { Post } from "@/types";

const REDDIT_TOKEN_URL = "https://www.reddit.com/api/v1/access_token";
const REDDIT_API_BASE = "https://oauth.reddit.com";

async function getAccessToken(): Promise<string> {
  if (!process.env.REDDIT_CLIENT_ID || process.env.REDDIT_CLIENT_ID.includes("mock")) return "";
  const credentials = btoa(
    `${process.env.REDDIT_CLIENT_ID}:${process.env.REDDIT_CLIENT_SECRET}`
  );

  const res = await fetch(REDDIT_TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": "ai-design-digest/1.0",
    },
    body: "grant_type=client_credentials",
  });

  const data = await res.json();
  return data.access_token;
}

export async function fetchRedditPosts(
  subreddits: string[],
  limit = 25
): Promise<Post[]> {
  const token = await getAccessToken();
  const posts: Post[] = [];

  for (const subreddit of subreddits) {
    // Strip the "r/" prefix if present
    const sub = subreddit.replace(/^r\//, "");

    const res = await fetch(
      `${REDDIT_API_BASE}/r/${sub}/top.json?t=day&limit=${limit}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "User-Agent": "ai-design-digest/1.0",
        },
      }
    );

    if (!res.ok) continue;

    const data = await res.json();
    const children = data?.data?.children ?? [];

    for (const child of children) {
      const p = child.data;
      posts.push({
        id: `reddit-${p.id}`,
        source: "reddit",
        sourceName: `r/${sub}`,
        title: p.title,
        summary: p.selftext
          ? p.selftext.slice(0, 200).trim() + "…"
          : "No preview available.",
        url: `https://reddit.com${p.permalink}`,
        fetchedAt: new Date().toISOString(),
        score: p.score,
        commentCount: p.num_comments,
      });
    }
  }

  return posts;
}
