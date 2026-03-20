import type { DigestSettings } from "@/types";

// These are the factory defaults written to the database on first run.
// Once saved by the user, these values are never read again in production.
// Edit freely — they only affect fresh installs.

export const DEFAULT_SETTINGS: DigestSettings = {
  postCount: 7,
  frequency: "daily",
  weekday: "Mon",
  deliveryTime: "09:00",
  sources: {
    reddit: true,
    hackernews: true,
    producthunt: true,
    twitter: false,   // Phase 2
    arena: false,     // Phase 2
    youtube: false,   // Phase 2
  },
  subreddits: [
    "r/UXDesign",
    "r/artificial",
    "r/MachineLearning",
    "r/ProductDesign",
    "r/ChatGPT",
  ],
  keywords: [
    "AI design",
    "generative UI",
    "design workflow",
    "Figma AI",
    "prompt UI",
    "UX patterns",
    "AI tools",
    "design system",
    "vibe design",
    "AI design tools",
    "ai",
    "design"
  ],
};

export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export const DELIVERY_TIMES = [
  "07:00",
  "08:00",
  "09:00",
  "12:00",
  "15:00",
  "18:00",
] as const;

export const DELIVERY_TIME_LABELS: Record<string, string> = {
  "07:00": "7:00 AM",
  "08:00": "8:00 AM",
  "09:00": "9:00 AM",
  "12:00": "12:00 PM",
  "15:00": "3:00 PM",
  "18:00": "6:00 PM",
};
