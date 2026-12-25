"use client";

import { brandStripItems } from "@/lib/profile-data";

export default function BrandTicker() {
  const doubled = [...brandStripItems, ...brandStripItems];

  return (
    <div className="relative overflow-hidden bg-[#050505] border-y border-white/10 py-4 select-none">
      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#050505] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#050505] to-transparent z-10" />

      <div
        className="flex gap-0 animate-marquee"
        style={{ width: "max-content", animationDuration: "30s" }}
      >
        {doubled.map((name, i) => (
          <div key={i} className="flex items-center flex-shrink-0">
            <span
              lang="en"
              className="text-[#71717A] text-xs font-bold tracking-[0.26em] uppercase px-6 whitespace-nowrap hover:text-white/80 transition-colors duration-200"
            >
              {name}
            </span>
            <span className="text-[#3F3F46] text-[8px]">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}
