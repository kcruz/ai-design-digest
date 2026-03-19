import type { Post } from "@/types";
import SourceBadge from "./SourceBadge";

interface DigestItemProps {
  post: Post;
}

export default function DigestItem({ post }: DigestItemProps) {
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 -mx-4 px-4 rounded-md transition-colors group"
    >
      <div className="flex items-center gap-2 mb-1.5">
        <SourceBadge source={post.source} sourceName={post.sourceName} />
      </div>
      <p className="text-[13px] font-medium text-gray-900 leading-snug mb-1 group-hover:text-gray-700">
        {post.title}
      </p>
      <p className="text-[12px] text-gray-500 leading-relaxed">
        {post.summary}
      </p>
    </a>
  );
}
