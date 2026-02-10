"use client";
import { useState } from "react";

export default function BreakingNews() {
  const [news] = useState<string[]>([
    "Election results coming in…",
    "Stock market hits record high",
    "Major storm warning in California",
  ]);

  return (
    <div className="bg-red-600 text-white px-4 py-2 flex overflow-x-auto whitespace-nowrap space-x-6 font-bold">
      <span className="flex-shrink-0">🔴 BREAKING:</span>
      {news.map((item, idx) => (
        <span key={idx} className="flex-shrink-0">{item}</span>
      ))}
    </div>
  );
}
