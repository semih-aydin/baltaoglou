"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { featureProject, portfolioProjects, type PortfolioProject } from "@/lib/profile-data";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function Portfolio() {
  return (
    <section id="projeler" className="py-20 md:py-28 bg-[#050505] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          viewport={{ once: true }}
          className="mb-14 md:mb-16"
        >
          <p className="eyebrow eyebrow-dark mb-4">Projeler &amp; İş Birlikleri</p>
          <div className="flex items-end justify-between gap-8">
            <h2
              className="font-extrabold text-white leading-[0.94] tracking-[-0.035em]"
              style={{ fontSize: "clamp(2.75rem, 6.5vw, 5.5rem)" }}
            >
              Yapılanlar.
            </h2>
            <p className="hidden md:block text-[#A1A1AA] text-sm max-w-[240px] leading-relaxed text-right">
              Uluslararası yayıncılıktan bağımsız motor sporları medya projelerine.
            </p>
          </div>
        </motion.div>

        {/* FEATURE CARD — Servus TV */}
        <FeatureCard />

        {/* Bento Row 2 (3 Cards: Red Bull TV 2-col, Diabolica 1-col, Socrates GP 1-col) */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioProjects.slice(0, 3).map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx + 1} />
          ))}
        </div>

        {/* Bento Row 3 (Socrates Dergi + High Limit + Metrics) */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioProjects.slice(3).map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx + 4} />
          ))}

          {/* Stats cell */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-[#111111] p-8 flex flex-col justify-between min-h-[260px] md:col-span-2 lg:col-span-1"
          >
            <div>
              <p className="eyebrow eyebrow-dark mb-6">2016 — 2026 Metrikler</p>
              <div className="space-y-6">
                <div>
                  <div className="text-4xl font-extrabold text-white tracking-tight tabular-nums">
                    89K+
                  </div>
                  <div className="text-[#A1A1AA] text-xs font-medium mt-1">
                    Instagram &amp; X Toplam Takipçi
                  </div>
                </div>
                <div className="h-px bg-white/10" />
                <div>
                  <div className="text-2xl font-extrabold text-[#60A5FA] tracking-tight tabular-nums">
                    5+
                  </div>
                  <div className="text-[#A1A1AA] text-xs font-medium mt-1">
                    TV, Podcast &amp; Dijital Yayın Platformu
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── Feature Card — Servus TV ─────────────────────────────── */
function FeatureCard() {
  return (
    <motion.a
      href={featureProject.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE }}
      viewport={{ once: true }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111111] hover:border-white/25 transition-[border-color,background-color] duration-200 p-8 md:p-12 cursor-pointer min-h-[360px]"
    >
      {/* Background Image — MotoGP racing action at Red Bull Ring */}
      <div className="absolute inset-0 z-0">
        <Image
          src={featureProject.bgImage}
          alt={featureProject.bgAlt}
          fill
          sizes="(max-width: 1200px) 100vw, 1152px"
          className="object-cover object-[70%_88%] opacity-35 group-hover:scale-[1.02] transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/65 to-[#0A0A0A]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/50 to-transparent" />
      </div>

      {/* Top row: tags and logo */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-6 w-full">
        <div className="flex flex-wrap items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-full border border-[#3B82F6]/40 bg-[#2563EB]/20 backdrop-blur-sm">
            <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#93C5FD]">
              {featureProject.badge}
            </span>
          </div>
          <span className="eyebrow eyebrow-dark">{featureProject.region}</span>
        </div>

        {/* Original red swirl + white wordmark SVG */}
        <div className="w-28 h-12 rounded-xl overflow-hidden border border-white/15 bg-[#18181B]/90 backdrop-blur-md flex items-center justify-center p-2">
          <Image
            src={featureProject.logoSrc}
            alt={`${featureProject.title} logosu`}
            width={100}
            height={36}
            className="object-contain w-full h-full"
          />
        </div>
      </div>

      {/* Bottom Row: title and descriptions */}
      <div className="relative z-10 mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-end w-full">
        <div>
          <h3
            className="font-extrabold text-white leading-[0.92] tracking-[-0.035em] mb-3"
            style={{ fontSize: "clamp(2.4rem, 4.8vw, 4.25rem)" }}
          >
            {featureProject.title}
          </h3>
          <p className="text-[#60A5FA] text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase">
            {featureProject.subtitle}
          </p>
        </div>

        <div className="md:max-w-sm justify-self-start md:justify-self-end">
          <p className="text-white/85 text-sm leading-relaxed mb-6">
            {featureProject.description}
          </p>
          <div className="inline-flex items-center gap-2 text-[#60A5FA] text-sm font-semibold group-hover:gap-3 transition-[gap,color] duration-200 group-hover:text-white">
            <span>ServusTV Spor&apos;u İncele</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </motion.a>
  );
}

/* ─── Project Card ──────────────────────────────────────────── */
function ProjectCard({ project, index }: { project: PortfolioProject; index: number }) {
  const colSpan = project.span === 2 ? "md:col-span-2" : "md:col-span-1";

  return (
    <motion.a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.04, ease: EASE }}
      viewport={{ once: true }}
      className={`group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111111] hover:border-white/25 hover:bg-[#161618] transition-[border-color,background-color] duration-200 p-7 cursor-pointer min-h-[260px] overflow-hidden ${colSpan}`}
    >
      {/* Background Cover Image with dark overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={project.bgImage}
          alt={project.bgAlt}
          fill
          sizes="(max-width: 768px) 100vw, 560px"
          className="object-cover opacity-22 group-hover:scale-[1.03] transition-transform duration-500 ease-out"
          style={{ objectPosition: project.bgPosition || "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/30" />
      </div>

      {/* Top Row: Logo Badge and Action Icon */}
      <div className="relative z-20 flex items-start justify-between">
        <div
          className={`h-12 overflow-hidden flex items-center justify-center border border-white/15 bg-[#18181B] ${
            project.logoCircle ? "w-12 rounded-full" : project.id === "diabolica" ? "w-24 rounded-xl px-2.5" : "w-12 rounded-xl"
          } ${project.logoFullBleed ? "p-0" : "p-1.5"}`}
        >
          <Image
            src={project.logoSrc}
            alt={`${project.title} logosu`}
            width={project.id === "diabolica" ? 96 : 48}
            height={48}
            className={`${project.logoFullBleed ? "object-cover" : "object-contain"} w-full h-full`}
          />
        </div>
        <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-white transition-colors duration-200" />
      </div>

      {/* Bottom Content Row */}
      <div className="relative z-20 mt-8">
        <p
          className="text-[11px] font-semibold tracking-[0.08em] mb-2"
          style={{ color: project.accentColor }}
        >
          {project.tag}
        </p>
        <h3 className="text-white font-bold text-xl tracking-tight leading-tight mb-2">
          {project.title}
        </h3>
        <p className="text-white/80 text-xs mb-2.5 font-medium">{project.subtitle}</p>
        <p className="text-[#A1A1AA] text-xs leading-relaxed max-w-sm">
          {project.description}
        </p>
      </div>
    </motion.a>
  );
}
