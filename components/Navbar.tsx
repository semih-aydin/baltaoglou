"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { navLinks, profileMeta, socialLinks } from "@/lib/profile-data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 60));

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveId(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const mobileSocials = socialLinks.filter((s) =>
    ["x", "instagram", "youtube", "kick"].includes(s.id)
  );

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.05 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,padding] duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-[#E4E4E7] py-3"
            : "py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Wordmark + Avatar */}
          <a
            href="#hero"
            className={`inline-flex items-center gap-2.5 font-extrabold tracking-[-0.02em] transition-colors duration-200 text-sm py-1.5 ${
              scrolled ? "text-[#0A0A0A]" : "text-white"
            }`}
          >
            <span className="relative w-7 h-7 rounded-full overflow-hidden border border-white/20 flex-shrink-0">
              <Image
                src="/emre-pp.jpg"
                alt={profileMeta.name}
                width={28}
                height={28}
                className="object-cover object-top w-full h-full"
              />
            </span>
            <span>{profileMeta.brandMark}</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Ana menü">
            {navLinks
              .filter((link) => link.href !== "#iletisim")
              .map((link) => {
                const isActive = activeId === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative text-xs font-medium tracking-[0.04em] transition-colors duration-200 hover:text-[#2563EB] py-2 ${
                      isActive
                        ? scrolled
                          ? "text-[#2563EB]"
                          : "text-white"
                        : scrolled
                        ? "text-[#52525B]"
                        : "text-white/75"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        className="absolute left-0 right-0 bottom-0.5 h-[2px] rounded-full bg-[#2563EB]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#iletisim"
              className={`inline-flex items-center justify-center min-h-[36px] text-xs font-semibold px-5 py-2 rounded-full tracking-[0.04em] transition-[background-color,color,border-color] duration-200 ${
                scrolled
                  ? "bg-[#0A0A0A] text-white hover:bg-[#2563EB]"
                  : "border border-white/30 text-white hover:bg-white hover:text-[#0A0A0A]"
              }`}
            >
              İletişim
            </a>
          </div>

          {/* Mobile toggle — 44x44px minimum touch target */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden flex flex-col items-center justify-center gap-[5px] w-11 h-11 -mr-2 rounded-lg transition-colors duration-200 ${
              scrolled && !mobileOpen ? "text-[#0A0A0A]" : "text-white"
            }`}
            aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={mobileOpen}
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
              className="block w-5 h-[1.5px] bg-current rounded-full"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              className="block w-5 h-[1.5px] bg-current rounded-full"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
              className="block w-5 h-[1.5px] bg-current rounded-full"
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile fullscreen menu */}
      <motion.div
        initial={false}
        animate={
          mobileOpen
            ? { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }
            : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }
        }
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 bg-[#0A0A0A] md:hidden flex flex-col pt-28 px-8 pb-12 ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <nav className="flex flex-col gap-1 flex-1" aria-label="Mobil menü">
          {navLinks.map((link, idx) => (
            <motion.a
              key={link.href}
              href={link.href}
              tabIndex={mobileOpen ? 0 : -1}
              initial={{ opacity: 0, x: -16 }}
              animate={mobileOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
              transition={{ delay: 0.05 * idx + 0.08, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setMobileOpen(false)}
              className="block text-3xl font-extrabold text-white/90 hover:text-[#60A5FA] py-3.5 border-b border-white/10 transition-colors"
            >
              {link.label}
            </motion.a>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0 }}
          animate={mobileOpen ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-6 pt-8"
        >
          {mobileSocials.map((s) => (
            <a
              key={s.id}
              href={s.href}
              tabIndex={mobileOpen ? 0 : -1}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] text-sm font-medium text-white/70 hover:text-[#60A5FA] transition-colors"
            >
              {s.name}
            </a>
          ))}
        </motion.div>
      </motion.div>
    </>
  );
}
