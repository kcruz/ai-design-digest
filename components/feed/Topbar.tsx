"use client";

import { formatDigestDate } from "@/lib/utils/format";
import type { Post, Source } from "@/types";

const SOURCE_LABELS: Record<string, string> = {
  reddit: "Reddit",
  hackernews: "Hacker News",
  producthunt: "Product Hunt",
};

interface TopbarProps {
  activePanel: "feed" | "settings";
  posts: Post[];
  totalPosts: number;
  activeSources: Set<Source>;
  fetching: boolean;
  onFetch: () => void;
}

export default function Topbar({
  activePanel,
  posts,
  totalPosts,
  activeSources,
  fetching,
  onFetch,
}: TopbarProps) {
  const isSettings = activePanel === "settings";

  const sourceLabel =
    activeSources.size === 0
      ? "no sources"
      : activeSources.size === 3
      ? "all sources"
      : Array.from(activeSources).map((s) => SOURCE_LABELS[s] ?? s).join(", ");

  const meta = isSettings
    ? "Configure your digest preferences"
    : `${formatDigestDate(new Date().toISOString())} · showing ${posts.length} of ${totalPosts} posts · ${sourceLabel}`;

  return (
    <header className="flex items-center justify-between px-6 py-3.5 bg-white border-b border-gray-100">
      <div className="flex flex-col gap-0.5">
        <h1 className="text-[14px] font-medium text-gray-900">
          {isSettings ? "Settings" : "Today's Digest"}
        </h1>
        <p className="text-[11px] text-gray-400">{meta}</p>
      </div>

      {!isSettings && (
        <button
          onClick={onFetch}
          disabled={fetching}
          className="flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-md border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={fetching ? "animate-spin" : ""}
          >
            <path d="M13.5 8A5.5 5.5 0 1 1 8 2.5" />
            <polyline points="11 1 14 4 11 7" />
          </svg>
          {fetching ? "Fetching..." : "Fetch now"}
        </button>
      )}
    </header>
  );
}
