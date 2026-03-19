import type { Post } from "@/types";

interface RawPost {
  title: string;
  body?: string;
  url: string;
  score?: number;
  commentCount?: number;
  source: Post["source"];
  sourceName: string;
}

// Minimum engagement thresholds per source
const THRESHOLDS = {
  reddit: { score: 50, comments: 10 },
  hackernews: { score: 50, comments: 5 },
  producthunt: { score: 0, comments: 0 }, // PH top posts are already curated
  twitter: { score: 0, comments: 0 },
  arena: { score: 0, comments: 0 },
  youtube: { score: 0, comments: 0 },
};

export function filterByKeywords(posts: RawPost[], keywords: string[]): RawPost[] {
  if (!keywords.length) return posts;

  const lowerKeywords = keywords.map((k) => k.toLowerCase());

  return posts.filter((post) => {
    const searchable = `${post.title} ${post.body ?? ""}`.toLowerCase();
    return lowerKeywords.some((kw) => searchable.includes(kw));
  });
}

export function filterByEngagement(posts: RawPost[]): RawPost[] {
  return posts.filter((post) => {
    const threshold = THRESHOLDS[post.source];
    const meetsScore = (post.score ?? 0) >= threshold.score;
    const meetsComments = (post.commentCount ?? 0) >= threshold.comments;
    // Must meet at least one threshold (score OR comments)
    return meetsScore || meetsComments;
  });
}

export function applyAllFilters(posts: RawPost[], keywords: string[]): RawPost[] {
  const byKeyword = filterByKeywords(posts, keywords);
  const byEngagement = filterByEngagement(byKeyword);
  return byEngagement;
}
