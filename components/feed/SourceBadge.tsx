import type { Source } from "@/types";

const BADGE_STYLES: Record<string, string> = {
  reddit: "bg-orange-50 text-orange-700",
  hackernews: "bg-amber-50 text-amber-700",
  producthunt: "bg-red-600 text-white",
  twitter: "bg-gray-100 text-gray-700",
  arena: "bg-gray-100 text-gray-700",
  youtube: "bg-red-50 text-red-700",
};

interface SourceBadgeProps {
  source: Source;
  sourceName: string;
}

export default function SourceBadge({ source, sourceName }: SourceBadgeProps) {
  const style = BADGE_STYLES[source] ?? "bg-gray-100 text-gray-600";
  return (
    <span
      className={`text-[10px] font-medium px-2 py-0.5 rounded-full tracking-wide ${style}`}
    >
      {sourceName}
    </span>
  );
}
