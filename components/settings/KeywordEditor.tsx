"use client";

import { useState } from "react";

interface KeywordEditorProps {
  items: string[];
  placeholder?: string;
  onChange: (items: string[]) => void;
}

export default function KeywordEditor({ items, placeholder, onChange }: KeywordEditorProps) {
  const [input, setInput] = useState("");

  function add() {
    const val = input.trim();
    if (!val || items.includes(val)) return;
    onChange([...items, val]);
    setInput("");
  }

  function remove(index: number) {
    onChange(items.filter((_, i) => i !== index));
  }

  return (
    <div className="pt-1">
      <div className="flex flex-wrap gap-1.5 mb-2">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-1 text-[12px] px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 border border-gray-200"
          >
            {item}
            <button
              onClick={() => remove(i)}
              className="text-gray-400 hover:text-gray-700 text-[14px] leading-none ml-0.5"
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && add()}
        placeholder={placeholder ?? "+ add item"}
        className="text-[12px] bg-transparent outline-none text-gray-600 placeholder-gray-300 w-full"
      />
    </div>
  );
}
