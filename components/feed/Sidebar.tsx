"use client";

import { SOURCE_COLORS } from "@/lib/utils/format";

type Panel = "feed" | "settings";

interface SidebarProps {
  open: boolean;
  activePanel: Panel;
  onToggle: () => void;
  onNavigate: (panel: Panel) => void;
}

const SOURCES = [
  { key: "reddit", label: "Reddit", live: true },
  { key: "hackernews", label: "Hacker News", live: true },
  { key: "producthunt", label: "Product Hunt", live: true },
  { key: "twitter", label: "X / Twitter", live: false },
  { key: "arena", label: "Are.na", live: false },
  { key: "youtube", label: "YouTube", live: false },
];

export default function Sidebar({ open, activePanel, onToggle, onNavigate }: SidebarProps) {
  return (
    <aside
      className={`
        flex flex-col bg-white border-r border-gray-100 transition-all duration-200 overflow-hidden
        ${open ? "w-56 px-4 py-6 gap-8 items-start" : "w-11 items-center py-4 px-0 gap-1"}
      `}
    >
      {/* Burger button */}
      <button
        onClick={onToggle}
        className="w-8 h-8 flex items-center justify-center rounded-md text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors flex-shrink-0"
        aria-label="Toggle sidebar"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <line x1="2" y1="4" x2="14" y2="4" />
          <line x1="2" y1="8" x2="14" y2="8" />
          <line x1="2" y1="12" x2="14" y2="12" />
        </svg>
      </button>

      {/* Expanded content */}
      {open && (
        <div className="flex flex-col gap-6 w-full flex-1">
          {/* Logo */}
          <span className="text-[13px] font-medium tracking-wide text-gray-900 px-2">
            digest<span className="text-gray-400 font-normal">.ai</span>
          </span>

          {/* Nav */}
          <nav className="flex flex-col gap-0.5">
            <NavItem
              label="Feed"
              active={activePanel === "feed"}
              onClick={() => onNavigate("feed")}
              icon={
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="1" y="1" width="6" height="6" rx="1" />
                  <rect x="9" y="1" width="6" height="6" rx="1" />
                  <rect x="1" y="9" width="6" height="6" rx="1" />
                  <rect x="9" y="9" width="6" height="6" rx="1" />
                </svg>
              }
            />
            <NavItem
              label="Settings"
              active={activePanel === "settings"}
              onClick={() => onNavigate("settings")}
              icon={
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="8" cy="8" r="2.5" />
                  <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.41 1.41M11.54 11.54l1.41 1.41M11.54 4.46l-1.41 1.41M4.46 11.54l-1.41 1.41" />
                </svg>
              }
            />
          </nav>

          {/* Sources list */}
          <div className="mt-auto">
            <p className="text-[10px] uppercase tracking-widest text-gray-400 px-2.5 mb-2">
              Sources
            </p>
            <div className="flex flex-col gap-1 px-2.5">
              {SOURCES.map((s) => (
                <div key={s.key} className="flex items-center gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{
                      background: s.live
                        ? SOURCE_COLORS[s.key]
                        : "#d1d5db",
                    }}
                  />
                  <span
                    className={`text-[12px] ${s.live ? "text-gray-600" : "text-gray-400"}`}
                  >
                    {s.label}
                    {!s.live && (
                      <span className="ml-1 text-gray-300">· soon</span>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

function NavItem({
  label,
  active,
  onClick,
  icon,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-2 w-full text-left px-2.5 py-1.5 rounded-md text-[13px] transition-colors
        ${active
          ? "bg-gray-100 text-gray-900 font-medium"
          : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
        }
      `}
    >
      <span className="opacity-60 flex-shrink-0">{icon}</span>
      {label}
    </button>
  );
}
