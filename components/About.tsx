"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { aboutData, profileMeta } from "@/lib/profile-data";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

function useCounter(target: number, duration = 0.75, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setCount(target);
      return;
    }
    let frameId: number;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [start, target, duration]);
  return count;
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} className="bg-[#050505] py-20 md:py-28 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Top row: eyebrow + portrait + bio */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: EASE }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 mb-16 md:mb-24 items-end"
        >
          <div>
            <h2 className="eyebrow eyebrow-blue mb-5">Hakkında</h2>
            <figure className="mb-6 max-w-xs">
              <div
                className="relative w-full rounded-2xl overflow-hidden border border-white/10"
                style={{ aspectRatio: "4/3" }}
              >
                <Image
                  src="/emre-pp.jpg"
                  alt="Emre Baltaoğlu — MotoGP ve WorldSBK spikeri, motorsporları yorumcusu"
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover object-top"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 to-transparent" />
              </div>
              <figcaption className="text-[#A1A1AA] text-[11px] font-mono tracking-wide mt-2">
                Emre Baltaoğlu · Yayıncı &amp; İçerik Üreticisi
              </figcaption>
            </figure>

            <blockquote
              className="text-white font-bold leading-[1.15] tracking-tight"
              style={{ fontSize: "clamp(1.4rem, 3vw, 2.2rem)" }}
            >
              &ldquo;{aboutData.quote}&rdquo;
            </blockquote>
            <p className="text-[#A1A1AA] text-xs tracking-[0.08em] mt-3">
              {aboutData.quoteAttribution}
            </p>
          </div>

          <div className="space-y-5">
            <p className="text-[#A1A1AA] text-base leading-[1.75]">{aboutData.bio}</p>
            <div className="flex flex-wrap gap-6">
              <a
                href={profileMeta.linktree}
                target="_blank"
                rel="noopener noreferrer"
                lang="en"
                className="inline-flex items-center min-h-[44px] text-xs font-semibold tracking-[0.12em] uppercase text-[#60A5FA] hover:text-white transition-colors duration-200 underline underline-offset-4 decoration-[#60A5FA]/40 hover:decoration-white/50"
              >
                Linktree →
              </a>
              <a
                href={`mailto:${profileMeta.email}`}
                className="inline-flex items-center min-h-[44px] text-xs font-semibold tracking-[0.12em] uppercase text-[#A1A1AA] hover:text-white transition-colors duration-200 underline underline-offset-4 decoration-white/20 hover:decoration-white/50"
              >
                E-posta →
              </a>
            </div>
          </div>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#27272A] rounded-2xl overflow-hidden border border-[#27272A]">
          {aboutData.stats.map((s, i) => (
            <StatCell key={s.label} stat={s} index={i} inView={inView} />
          ))}
        </div>

        {/* Bottom: positions strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
          className="mt-6 flex flex-wrap gap-2.5"
        >
          {aboutData.positions.map((pos) => (
            <div
              key={pos.label}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full border ${
                pos.active
                  ? "border-[#2563EB]/40 bg-[#2563EB]/10"
                  : "border-white/10 bg-[#111111]"
              }`}
            >
              {pos.active && (
                <span className="inline-block rounded-full h-1.5 w-1.5 bg-[#3B82F6] flex-shrink-0" />
              )}
              <span className="text-white text-xs font-semibold">{pos.label}</span>
              <span className="text-[#A1A1AA] text-xs">{pos.role}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function StatCell({
  stat,
  index,
  inView,
}: {
  stat: (typeof aboutData.stats)[0];
  index: number;
  inView: boolean;
}) {
  const count = useCounter(stat.value, 0.75 + index * 0.05, inView);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.45, delay: 0.1 + index * 0.05, ease: EASE }}
      className="bg-[#0A0A0A] px-6 py-8 md:px-8 md:py-10 flex flex-col gap-3"
    >
      <div className="flex items-end gap-0.5 leading-none">
        <span
          className="font-extrabold text-white tabular-nums"
          style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
        >
          {count}
        </span>
        <span
          className="font-extrabold text-[#3B82F6] mb-1"
          style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}
        >
          {stat.suffix}
        </span>
      </div>
      <div>
        <p className="text-white text-sm font-semibold leading-tight">{stat.label}</p>
        <p className="text-[#A1A1AA] text-xs tracking-wide mt-1">{stat.sublabel}</p>
      </div>
    </motion.div>
  );
}
