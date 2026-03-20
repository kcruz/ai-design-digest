export const runtime = "edge";

import { NextResponse } from "next/server";
import { fetchRedditPosts } from "@/lib/fetchers/reddit";
import { fetchHackerNewsPosts } from "@/lib/fetchers/hackernews";
import { fetchProductHuntPosts } from "@/lib/fetchers/producthunt";
import { applyAllFilters } from "@/lib/filters/keyword";
import { DEFAULT_SETTINGS } from "@/config/defaults";

// POST /api/digest — manually trigger a digest fetch
// In production this would read settings from Supabase per user
export async function POST() {
  try {
    if (!process.env.PRODUCT_HUNT_ACCESS_TOKEN) {
       return NextResponse.json({ error: "No PH token in process.env", keys: Object.keys(process.env).join(",") }, { status: 500 });
    }
    const settings = DEFAULT_SETTINGS; // TODO: load from Supabase for the current user

    const [redditPosts, hnPosts, phPosts] = await Promise.allSettled([
      settings.sources.reddit
        ? fetchRedditPosts(settings.subreddits)
        : Promise.resolve([]),
      settings.sources.hackernews
        ? fetchHackerNewsPosts()
        : Promise.resolve([]),
      settings.sources.producthunt
        ? fetchProductHuntPosts()
        : Promise.resolve([]),
    ]);

    const allPosts = [
      ...(redditPosts.status === "fulfilled" ? redditPosts.value : []),
      ...(hnPosts.status === "fulfilled" ? hnPosts.value : []),
      ...(phPosts.status === "fulfilled" ? phPosts.value : []),
    ];

    // Apply keyword + engagement filter
    const filtered = applyAllFilters(
      allPosts.map((p) => ({
        ...p,
        body: p.summary,
      })),
      settings.keywords
    );

    // Return up to postCount results
    const digest = filtered.slice(0, settings.postCount).map((p: any) => {
      const { body, ...rest } = p;
      return rest;
    });

    return NextResponse.json({ 
      data: digest,
      debug: {
        redditStatus: redditPosts.status,
        redditLen: redditPosts.status === "fulfilled" ? redditPosts.value.length : 0,
        hnStatus: hnPosts.status,
        hnLen: hnPosts.status === "fulfilled" ? hnPosts.value.length : 0,
        phStatus: phPosts.status,
        phLen: phPosts.status === "fulfilled" ? phPosts.value.length : 0,
        tokenStart: process.env.PRODUCT_HUNT_ACCESS_TOKEN?.substring(0, 4)
      }
    });
  } catch (error) {
    console.error("Digest fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch digest" }, { status: 500 });
  }
}
