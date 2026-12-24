"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ExternalLink, Copy, Check, Radio } from "lucide-react";
import {
  socialLinks,
  footerQuickLinks,
  profileMeta,
  type SocialProfile,
} from "@/lib/profile-data";

const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const TiktokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.77 1.52V6.73a4.85 4.85 0 0 1-1-.04z" />
  </svg>
);

const SpotifyIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
  </svg>
);

const KickIcon = ({ className }: { className?: string }) => (
  <Radio className={className} />
);

const iconBySocialId: Record<SocialProfile["id"], React.ComponentType<{ className?: string }>> = {
  x: XIcon,
  instagram: InstagramIcon,
  tiktok: TiktokIcon,
  youtube: YoutubeIcon,
  kick: KickIcon,
  spotify: SpotifyIcon,
  linkedin: LinkedinIcon,
};

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileMeta.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <footer id="iletisim" className="bg-[#0A0A0A] overflow-hidden">
      {/* Contact CTA band */}
      <div className="border-b border-white/10 py-20 md:py-24 px-6 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8"
          >
            <div>
              <p className="eyebrow eyebrow-blue mb-5">İletişim</p>
              <h2
                className="font-extrabold text-white leading-[0.94] tracking-[-0.035em]"
                style={{ fontSize: "clamp(2.8rem, 6vw, 5.25rem)" }}
              >
                Konuşalım.
              </h2>
              <p className="text-[#A1A1AA] text-base mt-4 max-w-sm leading-relaxed">
                Yayın iş birliği, sponsorluk ya da içerik üretimi için doğrudan yazabilirsiniz.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
              <a
                href={`mailto:${profileMeta.email}`}
                className="inline-flex items-center justify-center gap-3 min-h-[48px] px-7 py-3.5 bg-[#2563EB] text-white font-semibold rounded-full text-sm hover:bg-[#1d4ed8] active:scale-[0.98] transition-[background-color,transform] duration-200"
              >
                <Mail className="w-4 h-4" />
                {profileMeta.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3.5 rounded-full border border-white/15 bg-white/[0.04] text-white/85 text-xs font-semibold hover:bg-white/10 hover:border-white/30 transition-[background-color,border-color] duration-200"
                aria-label="E-posta adresini kopyala"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#4ade80]" />
                    <span>Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Kopyala</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Social links grid — 7 verified profiles */}
      <div className="py-14 px-6 md:px-12 lg:px-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3.5">
            {socialLinks.map((social, idx) => {
              const Icon = iconBySocialId[social.id];
              return (
                <motion.a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.035, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true }}
                  className="group flex flex-col gap-3 p-4 rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-[#3B82F6]/50 transition-[background-color,border-color] duration-200"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="w-5 h-5 text-white/75 group-hover:text-[#60A5FA] transition-colors duration-200" />
                    <ExternalLink className="w-3.5 h-3.5 text-white/35 group-hover:text-white/70 transition-colors duration-200" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-xs sm:text-sm tracking-tight truncate">
                      {social.handle}
                    </div>
                    <div className="text-[#A1A1AA] text-xs mt-0.5">{social.name}</div>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom bar with massive wordmark */}
      <div className="relative px-6 md:px-12 lg:px-20 pt-8 pb-8 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="overflow-hidden mb-6">
            <motion.div
              initial={{ opacity: 0, y: "50%" }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              className="text-white/[0.06] font-extrabold leading-none select-none tracking-tight"
              style={{ fontSize: "clamp(3rem, 12vw, 10rem)" }}
              aria-hidden="true"
            >
              {profileMeta.brandMark}
            </motion.div>
          </div>

          <div className="border-t border-white/10 pt-6 space-y-4">
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              {footerQuickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center min-h-[44px] text-white/70 text-xs font-medium hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-3 border-t border-white/10">
              <div className="flex flex-wrap gap-x-5 gap-y-1 items-center">
                <p className="text-[#A1A1AA] text-xs">
                  © 2026 {profileMeta.name}. Tüm hakları saklıdır.
                </p>
                <span className="text-white/25 hidden md:inline">·</span>
                <a
                  href="/gizlilik-politikasi"
                  className="inline-flex items-center min-h-[44px] text-white/60 text-xs hover:text-white transition-colors duration-200"
                >
                  Gizlilik Politikası
                </a>
                <a
                  href="/cerez-politikasi"
                  className="inline-flex items-center min-h-[44px] text-white/60 text-xs hover:text-white transition-colors duration-200"
                >
                  Çerez Politikası
                </a>
                <a
                  href="/kullanim-kosullari"
                  className="inline-flex items-center min-h-[44px] text-white/60 text-xs hover:text-white transition-colors duration-200"
                >
                  Kullanım Koşulları
                </a>
              </div>

              <a
                href="https://www.semihaydin.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] gap-1.5 group flex-shrink-0"
              >
                <span className="text-[#A1A1AA] text-xs group-hover:text-white transition-colors duration-200">
                  Developed by
                </span>
                <span className="text-white/85 text-xs font-semibold group-hover:text-[#60A5FA] transition-colors duration-200">
                  Semih Aydın
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
