// Phase 2 — Are.na fetcher
// Are.na has a public API — no auth required for public channels
// Docs: https://dev.are.na/documentation

import type { Post } from "@/types";

export async function fetchArenaPosts(
  _channels: string[]
): Promise<Post[]> {
  // TODO: Phase 2
  // 1. For each channel slug in _channels, fetch blocks
  // 2. Filter for links and text blocks relevant to AI design
  // 3. Map to Post type
  console.warn("Are.na fetcher not yet implemented (Phase 2)");
  return [];
}
