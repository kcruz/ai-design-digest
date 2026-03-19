// Phase 2 — YouTube fetcher
// Uses YouTube Data API v3
// Docs: https://developers.google.com/youtube/v3

import type { Post } from "@/types";

export async function fetchYouTubePosts(
  _keywords: string[]
): Promise<Post[]> {
  // TODO: Phase 2
  // 1. Search for videos by _keywords using YouTube Data API
  // 2. Filter by view velocity (views gained in first 48hrs)
  // 3. Map to Post type
  console.warn("YouTube fetcher not yet implemented (Phase 2)");
  return [];
}
