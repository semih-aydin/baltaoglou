"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  careerTimeline,
  type CareerCategory,
  type CareerMilestone,
} from "@/lib/profile-data";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const categories: CareerCategory[] = ["Tümü", "Yayıncılık", "Medya & Podcast", "Espor & İçerik"];

const sizeMap = { sm: "text-sm", md: "text-base", lg: "text-base" };

export default function Timeline() {
  const [selectedCategory, setSelectedCategory] = useState<CareerCategory>("Tümü");

  const filtered =
    selectedCategory === "Tümü"
      ? careerTimeline
      : careerTimeline.filter((m) => m.category === selectedCategory);

  return (
    <section id="kariyer" className="py-20 md:py-28 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header — editorial, split layout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 md:mb-16 items-end"
        >
          <div>
            <p className="eyebrow mb-4">2016 — 2026</p>
            <h2
              className="font-extrabold text-[#0A0A0A] leading-[0.94] tracking-[-0.035em]"
              style={{ fontSize: "clamp(2.8rem, 5.5vw, 5.25rem)" }}
            >
              Kariyer
              <br />
              <span className="text-[#71717A]">Yolculuğu.</span>
            </h2>
          </div>
          <p className="text-[#52525B] text-base leading-relaxed md:max-w-xs">
            Sıfır destekle Twitter&apos;dan başlayan yolculuğun uluslararası bir TV platformuna uzanan hikâyesi — on bir dönüm noktası.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-12 pb-6 border-b border-[#E4E4E7]"
          role="tablist"
          aria-label="Kariyer filtreleri"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            const count =
              cat === "Tümü"
                ? careerTimeline.length
                : careerTimeline.filter((m) => m.category === cat).length;

            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-2 min-h-[38px] px-4 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 ${
                  active
                    ? "bg-[#0A0A0A] text-white"
                    : "bg-white border border-[#E4E4E7] text-[#52525B] hover:border-[#0A0A0A]/40 hover:text-[#0A0A0A]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active ? "text-white/70" : "text-[#71717A]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="relative">
          <div
            className="absolute top-0 bottom-0 w-px bg-[#E4E4E7] hidden md:block"
            style={{ left: "8rem" }}
          />

          <div className="space-y-0">
            {filtered.map((m, i) => (
              <TimelineRow key={`${m.year}-${m.title}`} milestone={m} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineRow({
  milestone,
  index,
}: {
  milestone: CareerMilestone;
  index: number;
}) {
  const isHighlight = milestone.size === "lg";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.15), ease: EASE }}
      viewport={{ once: true, margin: "-40px" }}
      className={`relative flex gap-0 md:gap-8 items-start group ${
        isHighlight ? "py-7" : "py-5"
      } border-b border-[#E4E4E7]/70 last:border-0`}
    >
      {/* Year column */}
      <div className="hidden md:flex w-28 flex-shrink-0 flex-col items-end pr-6 pt-0.5 relative z-10">
        <span
          className={`font-bold tabular-nums leading-none ${
            isHighlight ? "text-2xl text-[#0A0A0A]" : "text-base text-[#52525B]"
          }`}
        >
          {milestone.year}
        </span>
        {milestone.month && (
          <span className="text-[11px] text-[#71717A] tracking-wider uppercase mt-1">
            {milestone.month}
          </span>
        )}
      </div>

      {/* Dot */}
      <div
        className="hidden md:flex absolute -translate-x-1/2 top-[1.75rem] z-20 items-center justify-center"
        style={{ left: "8rem" }}
      >
        <div
          className={`rounded-full border-2 border-[#FAFAFA] transition-transform duration-200 ${
            isHighlight ? "w-3.5 h-3.5" : "w-2.5 h-2.5"
          } group-hover:scale-110`}
          style={{ background: milestone.accent }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1 md:gap-8">
          <span className="md:hidden text-xs font-semibold text-[#52525B] tabular-nums mb-1">
            {milestone.year} · {milestone.month}
          </span>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <h3
                className={`font-bold leading-tight tracking-tight text-[#0A0A0A] ${
                  isHighlight ? "text-xl md:text-2xl" : "text-base md:text-lg"
                }`}
              >
                {milestone.title}
              </h3>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#F4F4F5] text-[#52525B]">
                {milestone.category}
              </span>
            </div>
            <p
              className={`text-[#52525B] leading-relaxed ${
                sizeMap[milestone.size]
              } max-w-lg`}
            >
              {milestone.description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
