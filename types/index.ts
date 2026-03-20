// ─── Post ────────────────────────────────────────────────────
export type Source = "reddit" | "hackernews" | "producthunt" | "twitter" | "arena" | "youtube";

export interface Post {
  id: string;
  source: Source;
  sourceName: string;       // e.g. "r/UXDesign", "Hacker News", "Product Hunt"
  title: string;
  summary: string;
  url: string;
  fetchedAt: string;        // ISO date string
  score?: number;
  commentCount?: number;
}

// ─── Settings ────────────────────────────────────────────────
export type Frequency = "daily" | "weekly";

export type Weekday = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export interface DigestSettings {
  id?: string;
  userId?: string;
  postCount: number;         // 1–10
  frequency: Frequency;
  weekday: Weekday;          // only used when frequency === "weekly"
  deliveryTime: string;      // e.g. "09:00"
  sources: {
    reddit: boolean;
    hackernews: boolean;
    producthunt: boolean;
    twitter: boolean;        // Phase 2
    arena: boolean;          // Phase 2
    youtube: boolean;        // Phase 2
  };
  subreddits: string[];      // e.g. ["r/UXDesign", "r/artificial"]
  keywords: string[];        // e.g. ["AI design", "Figma AI"]
}

// ─── Digest ──────────────────────────────────────────────────
export interface Digest {
  id: string;
  createdAt: string;
  posts: Post[];
}

// ─── API responses ───────────────────────────────────────────
export interface ApiResponse<T> {
  data?: T;
  error?: string;
}
