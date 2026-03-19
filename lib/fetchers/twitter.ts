// Phase 2 — Twitter/X fetcher
// Requires Twitter API v2 Bearer Token
// Docs: https://developer.twitter.com/en/docs/twitter-api

import type { Post } from "@/types";

export async function fetchTwitterPosts(
  _accounts: string[],
  _keywords: string[]
): Promise<Post[]> {
  // TODO: Phase 2
  // 1. For each account in _accounts, fetch their recent tweets
  // 2. Filter by _keywords
  // 3. Map to Post type
  console.warn("Twitter fetcher not yet implemented (Phase 2)");
  return [];
}
