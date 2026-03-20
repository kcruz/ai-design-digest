"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/feed/Sidebar";
import Topbar from "@/components/feed/Topbar";
import DigestFeed from "@/components/feed/DigestFeed";
import SettingsForm from "@/components/settings/SettingsForm";
import { DEFAULT_SETTINGS } from "@/config/defaults";
import type { DigestSettings, Post, Source } from "@/types";

// ─── Sample posts (replaced by real API data once backend is wired) ──────────
const SAMPLE_POSTS: Post[] = [
  {
    id: "reddit-1",
    source: "reddit",
    sourceName: "r/UXDesign",
    title: "I rebuilt my entire client onboarding using Claude + Figma — here's what actually worked",
    summary: "Designer walks through replacing briefing docs with an AI-assisted intake flow. Shares the actual prompt chain and Figma component structure used in production.",
    url: "https://reddit.com",
    fetchedAt: new Date().toISOString(),
  },
  {
    id: "ph-1",
    source: "producthunt",
    sourceName: "Product Hunt",
    title: "Lovable 2.0 — design-to-code with conversational AI",
    summary: "Major update to the design-to-code tool. New component editor lets designers iterate visually while the AI updates the underlying code in sync.",
    url: "https://producthunt.com",
    fetchedAt: new Date().toISOString(),
  },
  {
    id: "hn-1",
    source: "hackernews",
    sourceName: "Hacker News",
    title: "Show HN: I built a design system linter that uses an LLM to catch semantic inconsistencies",
    summary: "Developer shares a tool that goes beyond visual checks — reads component intent and flags when spacing or color use contradicts the system's own documentation.",
    url: "https://news.ycombinator.com",
    fetchedAt: new Date().toISOString(),
  },
  {
    id: "reddit-2",
    source: "reddit",
    sourceName: "r/artificial",
    title: "The \"AI feature graveyard\" — why most AI UX patterns fail after the first week",
    summary: "Thread analyzing why AI features get abandoned. Key finding: most fail because they optimize for the demo moment, not the tenth-use moment.",
    url: "https://reddit.com",
    fetchedAt: new Date().toISOString(),
  },
  {
    id: "ph-2",
    source: "producthunt",
    sourceName: "Product Hunt",
    title: "Motiff — Figma alternative built for AI-native design workflows",
    summary: "New design tool where AI is a first-class collaborator, not a plugin. Components are described in natural language and the tool maintains consistency automatically.",
    url: "https://producthunt.com",
    fetchedAt: new Date().toISOString(),
  },
  {
    id: "hn-2",
    source: "hackernews",
    sourceName: "Hacker News",
    title: "Why AI interfaces need a \"confidence layer\" — a product designer's take",
    summary: "Essay arguing that every AI output needs a visible confidence signal so users calibrate trust appropriately. Includes working prototype examples.",
    url: "https://news.ycombinator.com",
    fetchedAt: new Date().toISOString(),
  },
  {
    id: "reddit-3",
    source: "reddit",
    sourceName: "r/ProductDesign",
    title: "Sharing my AI-generated UI audit process — 3 months in, still using it",
    summary: "Designer shares a repeatable process using GPT-4o vision to audit UI consistency across large apps. Includes the exact prompt template and Notion workflow.",
    url: "https://reddit.com",
    fetchedAt: new Date().toISOString(),
  },
];

type Panel = "feed" | "settings";

export default function Home() {
  const [activePanel, setActivePanel] = useState<Panel>("feed");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settings, setSettings] = useState<DigestSettings>(DEFAULT_SETTINGS);
  const [posts, setPosts] = useState<Post[]>(SAMPLE_POSTS);
  const [fetching, setFetching] = useState(false);

  // ─── Feed filter state ───────────────────────────────────────
  const [visibleCount, setVisibleCount] = useState(settings.postCount);
  const [activeSources, setActiveSources] = useState<Set<Source>>(
    new Set<Source>(["reddit", "hackernews", "producthunt"])
  );

  const filteredPosts = posts
    .filter((p) => activeSources.has(p.source))
    .slice(0, visibleCount);

  useEffect(() => {
    handleFetch();
  }, []);

  // ─── Handlers ────────────────────────────────────────────────
  async function handleFetch() {
    setFetching(true);
    try {
      const res = await fetch("/api/digest", { method: "POST" });
      const json = await res.json();
      if (json.data && Array.isArray(json.data)) {
        setPosts(json.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFetching(false);
    }
  }

  function handleSaveSettings(updated: DigestSettings) {
    setSettings(updated);
    setVisibleCount(updated.postCount);
  }

  function handleNavigation(panel: Panel) {
    setActivePanel(panel);
    setSidebarOpen(false);
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar
        open={sidebarOpen}
        activePanel={activePanel}
        onToggle={() => setSidebarOpen((o) => !o)}
        onNavigate={handleNavigation}
      />

      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar
          activePanel={activePanel}
          posts={filteredPosts}
          totalPosts={posts.filter((p) => activeSources.has(p.source)).length}
          activeSources={activeSources}
          fetching={fetching}
          onFetch={handleFetch}
        />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-3xl mx-auto">
            {activePanel === "feed" && (
              <DigestFeed
                posts={filteredPosts}
                allPosts={posts}
                visibleCount={visibleCount}
                activeSources={activeSources}
                onCountChange={setVisibleCount}
                onSourcesChange={setActiveSources}
              />
            )}

            {activePanel === "settings" && (
              <SettingsForm
                settings={settings}
                onSave={handleSaveSettings}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
