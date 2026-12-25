"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from "framer-motion";
import { Tv2, Mic2, TvMinimal } from "lucide-react";
import { originPanels, type OriginPanel } from "@/lib/profile-data";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const PANEL_COUNT = originPanels.length;

const iconMap = {
  tv: Tv2,
  broadcast: TvMinimal,
  mic: Mic2,
};

function renderBrandText(text: string) {
  return text.split(/(Diabolica|High Limit|LinkedIn)/g).map((part, idx) =>
    part === "Diabolica" || part === "High Limit" || part === "LinkedIn" ? (
      <span key={idx} lang="en">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export default function OriginStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(PANEL_COUNT - 1, Math.max(0, Math.round(latest * (PANEL_COUNT - 1))));
    setActiveIndex(idx);
  });

  const xPercent = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -((PANEL_COUNT - 1) / PANEL_COUNT) * 100]
  );
  const smoothXPercent = useSpring(xPercent, { stiffness: 60, damping: 22, mass: 0.6 });
  const x = useTransform(smoothXPercent, (val) => `${val}%`);

  const scrollToPanel = (idx: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const maxScroll = el.offsetHeight - window.innerHeight;
    const targetScroll = sectionTop + (maxScroll * idx) / (PANEL_COUNT - 1);
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  return (
    <section id="hikaye">
      {/* ──────────────── DESKTOP LAYOUT (Sticky Horizontal Scroll) ──────────────── */}
      <div
        ref={containerRef}
        className="hidden md:block relative bg-[#FAFAFA]"
        style={{ height: `${PANEL_COUNT * 100}vh` }}
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          {/* Top label + interactive panel indicator */}
          <div className="absolute top-16 left-0 right-0 z-20 flex items-center justify-between px-8 md:px-16 pt-4">
            <span className="eyebrow pointer-events-none">Kurucu Hikâye</span>
            <div className="flex items-center gap-2" role="tablist" aria-label="Hikâye adımları">
              {originPanels.map((p, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => scrollToPanel(idx)}
                    className={`min-h-[36px] px-2.5 rounded-full font-mono text-[11px] font-semibold transition-colors duration-200 ${
                      isActive
                        ? "bg-[#0A0A0A] text-white"
                        : "text-[#52525B] hover:text-[#0A0A0A] hover:bg-[#E4E4E7]/60"
                    }`}
                  >
                    {p.index}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontal track */}
          <motion.div
            className="flex h-full"
            style={{ x, width: `${PANEL_COUNT * 100}vw` }}
          >
            {originPanels.map((panel) => (
              <Panel key={panel.id} panel={panel} />
            ))}
          </motion.div>

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E4E4E7] z-20">
            <motion.div
              className="h-full bg-[#0A0A0A]"
              style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
            />
          </div>
        </div>
      </div>

      {/* ──────────────── MOBILE LAYOUT (Clean Vertical Scroll) ──────────────── */}
      <div className="block md:hidden bg-[#FAFAFA] py-20 px-6 space-y-14">
        <div className="border-b border-[#E4E4E7] pb-6">
          <p className="eyebrow mb-2">Kurucu Hikâye</p>
          <h2 className="font-extrabold text-[#0A0A0A] text-3xl tracking-tight leading-tight">
            Başlangıçtan Bugüne.
          </h2>
        </div>

        <div className="space-y-14">
          {originPanels.map((panel) => (
            <motion.div
              key={panel.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              viewport={{ once: true, margin: "-40px" }}
              className="space-y-5"
            >
              <div className="flex items-center gap-3">
                <span
                  className="text-[11px] font-bold tracking-[0.2em] uppercase"
                  style={{ color: panel.accentColor }}
                >
                  {panel.tag}
                </span>
                <span className="text-xs text-[#52525B] tracking-wider font-mono">
                  {panel.year}
                </span>
              </div>

              <div>
                <p className="eyebrow mb-2">{renderBrandText(panel.leftContent.eyebrow)}</p>
                <h3 className="font-extrabold text-2xl text-[#0A0A0A] tracking-tight leading-tight mb-3">
                  {panel.leftContent.headline.join(" ")}
                </h3>
                <p className="text-[#52525B] text-sm leading-relaxed">
                  {panel.leftContent.body}
                </p>
              </div>

              <div className="pt-1">
                <RightContent panel={panel} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Panel({ panel }: { panel: OriginPanel }) {
  const { leftContent, accentColor } = panel;

  return (
    <div
      className="relative w-screen h-full flex-shrink-0 flex items-center px-8 md:px-16 lg:px-24"
      style={{ width: "100vw" }}
    >
      <div className="absolute right-8 bottom-8 pointer-events-none select-none z-0">
        <span className="font-black leading-none text-[16vw] opacity-[0.035] text-[#0A0A0A]">
          {panel.index}
        </span>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center pt-24 pb-12">
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-5">
            <span
              className="text-[11px] font-bold tracking-[0.2em] uppercase"
              style={{ color: accentColor }}
            >
              {panel.tag}
            </span>
            <span className="text-xs text-[#52525B] tracking-wider font-mono">
              {panel.year}
            </span>
          </div>

          <p className="eyebrow mb-4">{renderBrandText(leftContent.eyebrow)}</p>

          <h2
            className="font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0A0A0A] mb-5"
            style={{ fontSize: "clamp(2.1rem, 3.8vw, 3.5rem)" }}
          >
            {leftContent.headline.map((line, i) => (
              <span key={i} className="block">
                {i === 1 ? <span style={{ color: accentColor }}>{line}</span> : line}
              </span>
            ))}
          </h2>

          <p className="text-[#52525B] text-base leading-[1.75] max-w-md">
            {leftContent.body}
          </p>
        </div>

        <div className="flex flex-col justify-center gap-4">
          <RightContent panel={panel} />
        </div>
      </div>
    </div>
  );
}

function RightContent({ panel }: { panel: OriginPanel }) {
  const { rightContent, accentColor } = panel;
  const cardBase = "bg-white border border-[#E4E4E7] rounded-2xl";
  const shadow = { boxShadow: "0 4px 24px rgba(0,0,0,0.05)" };

  if (rightContent.type === "milestone") {
    return (
      <>
        <div className={`${cardBase} p-7 md:p-8`} style={shadow}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full" style={{ background: accentColor }} />
            <span className="eyebrow" style={{ color: accentColor }}>
              {rightContent.badge}
            </span>
          </div>
          <h3 className="text-[#0A0A0A] text-xl font-bold tracking-tight mb-3">
            {rightContent.title}
          </h3>
          <p className="text-[#52525B] text-sm leading-relaxed">{rightContent.text}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-3">
          {rightContent.stats.map((s) => (
            <div key={s.label} className={`${cardBase} p-5`} style={shadow}>
              <div className="text-xl font-bold tracking-tight mb-0.5" style={{ color: accentColor }}>
                {s.value}
              </div>
              <div className="eyebrow">{renderBrandText(s.label)}</div>
            </div>
          ))}
        </div>
      </>
    );
  }

  if (rightContent.type === "brand") {
    return (
      <>
        <div className={`${cardBase} p-7 md:p-8 overflow-hidden relative`} style={shadow}>
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <div
                className="font-black tracking-[-0.04em] leading-none mb-2"
                style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", color: accentColor }}
              >
                {rightContent.brandName}
              </div>
              <div className="eyebrow">{rightContent.brandSub}</div>
            </div>
            <div className="w-16 h-10 rounded-xl bg-[#0A0A0A] flex items-center justify-center p-2 flex-shrink-0">
              <Image
                src="/diabolica-logo.png"
                alt="Diabolica"
                width={56}
                height={24}
                className="object-contain w-full h-full"
              />
            </div>
          </div>
          <p className="text-[#52525B] text-sm leading-relaxed">{rightContent.description}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-3">
          {rightContent.stats.map((s) => (
            <div key={s.label} className={`${cardBase} p-5`} style={shadow}>
              <div className="text-xl font-bold tracking-tight mb-0.5" style={{ color: accentColor }}>
                {s.value}
              </div>
              <div className="eyebrow">{renderBrandText(s.label)}</div>
            </div>
          ))}
        </div>
      </>
    );
  }

  if (rightContent.type === "platforms") {
    return (
      <>
        <div className="flex flex-col gap-3">
          {rightContent.platforms.map((platform) => {
            const Icon = iconMap[platform.iconKey];
            return (
              <div
                key={platform.name}
                className={`${cardBase} flex items-center justify-between p-5`}
                style={shadow}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: accentColor + "14" }}
                  >
                    <Icon className="w-5 h-5" style={{ color: accentColor }} />
                  </div>
                  <div>
                    <div className="font-bold text-[#0A0A0A] text-sm leading-tight">
                      {platform.name}
                    </div>
                    <div className="text-[#52525B] text-xs mt-0.5">{platform.role}</div>
                  </div>
                </div>
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: accentColor }}
                />
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-2 gap-3 mt-3">
          {rightContent.stats.map((s) => (
            <div key={s.label} className={`${cardBase} p-5`} style={shadow}>
              <div className="text-xl font-bold tracking-tight mb-0.5" style={{ color: accentColor }}>
                {s.value}
              </div>
              <div className="eyebrow">{s.label}</div>
            </div>
          ))}
        </div>
      </>
    );
  }

  return null;
}
