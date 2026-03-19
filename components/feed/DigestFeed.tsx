"use client";

import { useState, useRef, useEffect } from "react";
import type { Post, Source } from "@/types";
import DigestItem from "./DigestItem";

const ALL_SOURCES: Source[] = ["reddit", "hackernews", "producthunt"];
const SOURCE_LABELS: Record<string, string> = {
  reddit: "Reddit",
  hackernews: "Hacker News",
  producthunt: "Product Hunt",
};
const SOURCE_COLORS: Record<string, string> = {
  reddit: "#FF4500",
  hackernews: "#FF6700",
  producthunt: "#DA5520",
};

interface DigestFeedProps {
  posts: Post[];
  allPosts: Post[];
  visibleCount: number;
  activeSources: Set<Source>;
  onCountChange: (n: number) => void;
  onSourcesChange: (sources: Set<Source>) => void;
}

export default function DigestFeed({
  posts,
  allPosts,
  visibleCount,
  activeSources,
  onCountChange,
  onSourcesChange,
}: DigestFeedProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function toggleAll() {
    if (activeSources.size === ALL_SOURCES.length) {
      onSourcesChange(new Set());
    } else {
      onSourcesChange(new Set(ALL_SOURCES));
    }
  }

  function toggleSource(src: Source) {
    const next = new Set(activeSources);
    if (next.has(src)) next.delete(src);
    else next.add(src);
    onSourcesChange(next);
  }

  const sourceLabel =
    activeSources.size === 0
      ? "No sources"
      : activeSources.size === ALL_SOURCES.length
      ? "All sources"
      : activeSources.size === 1
      ? SOURCE_LABELS[Array.from(activeSources)[0]]
      : `${activeSources.size} sources`;

  return (
    <div>
      {/* Filter bar */}
      <div className="flex items-center gap-2 mb-4">
        {/* Source multiselect */}
        <span className="text-[11px] text-gray-400">Source</span>
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((o) => !o)}
            className="flex items-center gap-1.5 h-7 px-2.5 text-[12px] rounded-md border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 transition-colors"
          >
            {sourceLabel}
            <svg
              width="10" height="6" viewBox="0 0 10 6" fill="none"
              className={`transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
            >
              <path d="M1 1L5 5L9 1" stroke="#888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {dropdownOpen && (
            <div className="absolute top-[calc(100%+4px)] left-0 z-50 bg-white border border-gray-200 rounded-md shadow-md min-w-[160px] overflow-hidden">
              {/* All sources */}
              <button
                onClick={toggleAll}
                className="flex items-center gap-2 w-full px-3 py-2 text-[12px] font-medium text-gray-800 hover:bg-gray-50 border-b border-gray-100"
              >
                <Checkbox checked={activeSources.size === ALL_SOURCES.length} />
                All sources
              </button>

              {ALL_SOURCES.map((src) => (
                <button
                  key={src}
                  onClick={() => toggleSource(src)}
                  className="flex items-center gap-2 w-full px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 border-b border-gray-100 last:border-0"
                >
                  <Checkbox checked={activeSources.has(src)} />
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: SOURCE_COLORS[src] }}
                  />
                  {SOURCE_LABELS[src]}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Post count dropdown */}
        <span className="text-[11px] text-gray-400 ml-2">Show</span>
        <select
          value={visibleCount}
          onChange={(e) => onCountChange(Number(e.target.value))}
          className="h-7 px-2.5 pr-7 text-[12px] rounded-md border border-gray-200 bg-white text-gray-700 outline-none cursor-pointer appearance-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%23888' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 8px center",
            minWidth: "90px",
          }}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "post" : "posts"}
            </option>
          ))}
        </select>
      </div>

      {/* Post list */}
      <div>
        {posts.length === 0 ? (
          <p className="text-[13px] text-gray-400 py-8">
            No posts for the selected sources.
          </p>
        ) : (
          posts.map((post) => <DigestItem key={post.id} post={post} />)
        )}
      </div>
    </div>
  );
}

function Checkbox({ checked }: { checked: boolean }) {
  return (
    <span
      className={`
        flex-shrink-0 w-3.5 h-3.5 rounded-sm border flex items-center justify-center transition-colors
        ${checked ? "bg-gray-900 border-gray-900" : "bg-white border-gray-300"}
      `}
    >
      {checked && (
        <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
          <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}
