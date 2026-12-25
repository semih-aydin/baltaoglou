"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
  useMotionValue,
  useAnimationFrame,
  type Variants,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { heroData } from "@/lib/profile-data";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const smoothContentY = useSpring(contentY, { stiffness: 50, damping: 25 });

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.playbackRate = 0.65;

      const handleVideoLoad = () => {
        setVideoLoaded(true);
      };

      video.addEventListener("loadeddata", handleVideoLoad);
      video.addEventListener("canplay", handleVideoLoad);

      if (video.readyState >= 2) {
        handleVideoLoad();
      }

      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });

      return () => {
        video.removeEventListener("loadeddata", handleVideoLoad);
        video.removeEventListener("canplay", handleVideoLoad);
      };
    }
  }, []);

  const wordVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.035, delayChildren: 0.25 } },
  };
  const charVariant: Variants = {
    hidden: { opacity: 0, y: 56 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: EASE },
    },
  };
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full h-[100dvh] overflow-hidden bg-[#050505]"
    >
      {/* ── Video ─────────────────────────────────── */}
      <motion.div className="absolute inset-0" style={{ scale: videoScale }}>
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/baltaogluredbull.jpg"
          onLoadedData={() => setVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover object-[58%_center] md:object-center transition-opacity duration-[1200ms] ${
            videoLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src="/Baltaoglouvideolitehandbrak.mp4" type="video/mp4" />
        </video>
        <div
          className={`absolute inset-0 bg-[#050505] transition-opacity duration-[1200ms] ${
            videoLoaded ? "opacity-0" : "opacity-100"
          }`}
        />
      </motion.div>

      {/* ── Overlay system ────────────────────────── */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/75 via-[#050505]/25 to-transparent z-10" />
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#050505]/50 to-transparent z-10" />

      {/* ── Main content ────────────────────────── */}
      <motion.div
        className="relative z-20 h-full flex flex-col justify-end pb-24 sm:pb-28 md:pb-36 px-6 sm:px-8 md:px-16 lg:px-20 lg:pr-44"
        style={{ y: smoothContentY, opacity }}
      >
        {/* Eyebrow */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.15 }}
          className="flex items-center gap-3 mb-5"
        >
          <div className="h-px w-8 bg-[#3B82F6] flex-shrink-0" />
          <span className="text-[#60A5FA] text-[11px] font-semibold tracking-[0.2em] uppercase">
            {heroData.eyebrow}
          </span>
        </motion.div>

        {/* Massive left-aligned title */}
        <h1 className="overflow-hidden mb-5" aria-label="Emre Baltaoğlu">
          <motion.div
            variants={wordVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col lg:flex-row lg:flex-wrap lg:gap-x-[0.28em] gap-y-1"
            style={{ fontSize: "clamp(2.5rem, 7.6vw, 7.75rem)" }}
          >
            <div className="flex flex-row">
              {"EMRE".split("").map((char, idx) => (
                <motion.span
                  key={`emre-${idx}`}
                  variants={charVariant}
                  className="inline-block text-white font-black leading-[0.92] tracking-[-0.025em] select-none"
                >
                  {char}
                </motion.span>
              ))}
            </div>
            {" "}
            <div className="flex flex-row">
              {"BALTAOĞLU".split("").map((char, idx) => (
                <motion.span
                  key={`baltaoglu-${idx}`}
                  variants={charVariant}
                  className="inline-block text-white font-black leading-[0.92] tracking-[-0.025em] select-none"
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </h1>

        {/* Role line */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-x-5 sm:gap-y-1 mb-7"
        >
          {heroData.roles.map((role, idx) => (
            <span key={role} className="flex items-center gap-5">
              <span className="text-white/80 text-xs md:text-sm tracking-[0.06em] font-medium">
                {role}
              </span>
              {idx < heroData.roles.length - 1 && (
                <span className="hidden sm:inline-block w-px h-3.5 bg-white/25" aria-hidden="true" />
              )}
            </span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.85 }}
          className="flex flex-wrap items-center gap-3 sm:gap-4"
        >
          <a
            href="#iletisim"
            className="inline-flex items-center justify-center min-h-[44px] px-6 sm:px-7 py-3 bg-[#2563EB] text-white text-xs font-semibold tracking-[0.06em] uppercase whitespace-nowrap rounded-full hover:bg-[#1d4ed8] active:scale-[0.98] transition-[background-color,transform] duration-200"
          >
            İletişime Geç
          </a>
          <a
            href="#projeler"
            className="inline-flex items-center justify-center min-h-[44px] px-6 sm:px-7 py-3 border border-white/30 bg-[#050505]/40 backdrop-blur-sm text-white/90 text-xs font-semibold tracking-[0.06em] uppercase whitespace-nowrap rounded-full hover:border-white/60 hover:text-white active:scale-[0.98] transition-[border-color,color,transform] duration-200"
          >
            Projeleri Gör
          </a>
        </motion.div>
      </motion.div>

      {/* ── Right-side stats (desktop) ────────────── */}
      <motion.div
        className="absolute right-10 bottom-32 z-20 hidden lg:flex flex-col gap-6 text-right"
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.95, duration: 0.6, ease: EASE }}
      >
        {heroData.stats.map((s) => (
          <div key={s.label}>
            <div className="text-white text-2xl font-bold leading-none tabular-nums">{s.val}</div>
            <div className="text-white/60 text-[11px] tracking-[0.14em] uppercase mt-1">{s.label}</div>
          </div>
        ))}
      </motion.div>

      {/* ── Bottom velocity-driven ticker ─────────── */}
      <HeroVelocityTicker items={heroData.tickerItems} />

      {/* ── Scroll arrow ──────────────────────────── */}
      <motion.div
        className="absolute right-8 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <ArrowDown className="w-3.5 h-3.5 text-white/40" />
        <div
          className="text-white/40 text-[10px] tracking-[0.25em] uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          Kaydır
        </div>
      </motion.div>
    </section>
  );
}

function HeroVelocityTicker({ items }: { items: string[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 300 });
  const velocityBoost = useTransform(smoothVelocity, [-1200, 0, 1200], [2.4, 0, 2.4]);
  const [hovered, setHovered] = useState(false);

  useAnimationFrame((_, delta) => {
    if (hovered) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth <= 0) return;

    const speed = 38 + Math.abs(velocityBoost.get()) * 35;
    let next = x.get() - (speed * delta) / 1000;
    if (next <= -halfWidth) {
      next += halfWidth;
    }
    x.set(next);
  });

  const doubled = [...items, ...items];

  return (
    <motion.div
      className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-[#050505]/85 backdrop-blur-sm py-3 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.05, duration: 0.5 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        ref={trackRef}
        className="flex gap-0 will-change-transform"
        style={{ x, width: "max-content" }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-6 flex-shrink-0 px-6">
            <span className="text-white/65 text-[11px] tracking-[0.16em] uppercase whitespace-nowrap">
              {item}
            </span>
            <span className="text-[#3B82F6]/70 text-[8px]">◆</span>
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}
