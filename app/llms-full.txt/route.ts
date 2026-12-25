import {
  aboutData,
  broadcastHighlightsRow1,
  broadcastHighlightsRow2,
  careerTimeline,
  faqItems,
  featureProject,
  originPanels,
  portfolioProjects,
  profileMeta,
  seoData,
  socialLinks,
} from "@/lib/profile-data";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${profileMeta.name} — Tam Profil & Yayıncılık Kayıtları`,
    "",
    `> ${profileMeta.description}`,
    "",
    "## Kişi ve Kurumsal Bilgiler",
    `- Ad Soyad: ${profileMeta.name}`,
    `- Bilinen Kullanıcı Adları: ${seoData.alternateNames.join(", ")}`,
    `- Meslek / Unvan: ${profileMeta.jobTitle}`,
    `- Mezuniyet: ${seoData.alumniOf}`,
    `- İletişim E-posta: ${profileMeta.email}`,
    `- Web Sitesi: ${profileMeta.domain}`,
    `- Linktree: ${profileMeta.linktree}`,
    `- Son Güncelleme: ${seoData.lastUpdated}`,
    "",
    "## Kısa Özgeçmiş",
    `"${aboutData.quote}" (${aboutData.quoteAttribution})`,
    "",
    aboutData.bio,
    "",
    "## Aktif & Geçmiş Görevler",
    ...aboutData.positions.map(
      (pos) => `- ${pos.label}: ${pos.role} (${pos.active ? "Aktif" : "Tamamlandı"})`
    ),
    "",
    "## Sayısal Göstergeler",
    ...aboutData.stats.map(
      (stat) => `- ${stat.value}${stat.suffix} ${stat.label} (${stat.sublabel})`
    ),
    "",
    "## Hikâye Aşamaları",
    ...originPanels.map(
      (panel) =>
        `- ${panel.year} [${panel.tag}] ${panel.leftContent.headline.join(" ")}: ${panel.leftContent.body}`
    ),
    "",
    "## Projeler & Yayıncılık",
    `- ${featureProject.title} | ${featureProject.subtitle} | ${featureProject.href}`,
    `  ${featureProject.description}`,
    ...portfolioProjects.map(
      (p) => `- ${p.title} | ${p.subtitle} | ${p.href}\n  ${p.description}`
    ),
    "",
    "## Öne Çıkan Yayınlar & Bölümler",
    ...[...broadcastHighlightsRow1, ...broadcastHighlightsRow2].map(
      (b) => `- [${b.platform}] ${b.title} — ${b.subtitle} (${b.href})`
    ),
    "",
    "## Kariyer Zaman Çizelgesi (2016–2026)",
    ...careerTimeline.map(
      (m) => `- ${m.month} ${m.year} | ${m.title} (${m.category}): ${m.description}`
    ),
    "",
    "## Resmi Profiller & Bağlantılar",
    ...socialLinks.map((s) => `- ${s.name} (${s.handle}): ${s.href}`),
    "",
    "## Sıkça Sorulan Sorular (AEO Knowledge Base)",
    ...faqItems.flatMap((item, index) => [
      `### ${index + 1}. ${item.question}`,
      item.answer,
      "",
    ]),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
