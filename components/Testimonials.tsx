"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  broadcastHighlightsRow1,
  broadcastHighlightsRow2,
  type BroadcastHighlight,
} from "@/lib/profile-data";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function Testimonials() {
  const doubledRow1 = [...broadcastHighlightsRow1, ...broadcastHighlightsRow1];
  const doubledRow2 = [...broadcastHighlightsRow2, ...broadcastHighlightsRow2];

  return (
    <section id="yayinlar" className="py-20 md:py-28 overflow-hidden bg-white">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        viewport={{ once: true }}
        className="px-6 md:px-12 lg:px-20 mb-14"
      >
        <div className="max-w-6xl mx-auto flex items-end justify-between gap-8">
          <div>
            <p className="eyebrow mb-4">Yayın Ekosistemi</p>
            <h2
              className="font-extrabold text-[#0A0A0A] leading-[0.94] tracking-[-0.035em]"
              style={{ fontSize: "clamp(2.6rem, 5.2vw, 4.75rem)" }}
            >
              Seçme Yayınlar.
            </h2>
          </div>
          <div className="hidden md:block">
            <p className="text-[#52525B] text-xs max-w-[220px] text-right leading-relaxed">
              Podcast bölümleri, canlı yayınlar ve resmi video kanallarına doğrudan bağlantılar.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Row 1 — scrolls left seamlessly */}
      <div className="relative overflow-hidden mb-3">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 md:w-20 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 md:w-20 bg-gradient-to-l from-white to-transparent z-10" />
        <div
          className="flex gap-3 animate-marquee"
          style={{ width: "max-content", animationDuration: "38s" }}
        >
          {doubledRow1.map((item, i) => (
            <BroadcastCard key={`r1-${i}`} item={item} variant="light" />
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right seamlessly, dark */}
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 md:w-20 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 md:w-20 bg-gradient-to-l from-white to-transparent z-10" />
        <div
          className="flex gap-3 animate-marquee-reverse"
          style={{ width: "max-content", animationDuration: "34s" }}
        >
          {doubledRow2.map((item, i) => (
            <BroadcastCard key={`r2-${i}`} item={item} variant="dark" />
          ))}
        </div>
      </div>
    </section>
  );
}

function BroadcastCard({
  item,
  variant,
}: {
  item: BroadcastHighlight;
  variant: "light" | "dark";
}) {
  const isLight = variant === "light";

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex-shrink-0 w-72 md:w-84 rounded-xl px-6 py-5 border transition-[border-color,background-color] duration-200 ${
        isLight
          ? "bg-[#FAFAFA] border-[#E4E4E7] hover:border-[#1D4ED8]/40 hover:bg-white"
          : "bg-[#111111] border-[#27272A] hover:border-[#F87171]/40 hover:bg-[#161618]"
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div
            className={`w-1.5 h-1.5 rounded-full ${
              isLight ? "bg-[#1D4ED8]" : "bg-[#F87171]"
            }`}
          />
          <span
            className={`text-[11px] font-semibold tracking-[0.12em] uppercase ${
              isLight ? "text-[#1D4ED8]" : "text-[#F87171]"
            }`}
          >
            {item.platform}
          </span>
        </div>
        <ArrowUpRight
          className={`w-3.5 h-3.5 transition-colors ${
            isLight
              ? "text-[#71717A] group-hover:text-[#0A0A0A]"
              : "text-white/40 group-hover:text-white"
          }`}
        />
      </div>

      <h3
        className={`text-sm font-bold leading-snug mb-1.5 ${
          isLight ? "text-[#0A0A0A]" : "text-white"
        }`}
      >
        {item.title}
      </h3>
      <p
        className={`text-xs leading-relaxed ${
          isLight ? "text-[#52525B]" : "text-[#A1A1AA]"
        }`}
      >
        {item.subtitle}
      </p>
    </a>
  );
}
