import {
  aboutData,
  faqItems,
  featureProject,
  portfolioProjects,
  profileMeta,
  seoData,
  socialLinks,
} from "@/lib/profile-data";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${profileMeta.name} (${seoData.alternateNames[0]})`,
    "",
    `> ${profileMeta.description}`,
    "",
    "## Kimlik Özeti",
    `- Ad Soyad: ${profileMeta.name}`,
    `- Unvan: ${profileMeta.jobTitle}`,
    `- Eğitim: ${seoData.alumniOf}`,
    `- Uzmanlık Alanları: ${seoData.knowsAbout.join(", ")}`,
    `- E-posta: ${profileMeta.email}`,
    `- Resmi Web Sitesi: ${profileMeta.domain}`,
    `- Linktree: ${profileMeta.linktree}`,
    `- Son Güncelleme: ${seoData.lastUpdated}`,
    "",
    "## Biyografi",
    aboutData.bio,
    "",
    "## Ana Yayınlar & Projeler",
    `- [${featureProject.title} (${featureProject.subtitle})](${featureProject.href}): ${featureProject.description}`,
    ...portfolioProjects.map(
      (p) => `- [${p.title} (${p.subtitle})](${p.href}): ${p.description}`
    ),
    "",
    "## Resmi Sosyal Medya & Yayın Kanalları",
    ...socialLinks.map((s) => `- ${s.name} (${s.handle}): ${s.href}`),
    "",
    "## Sıkça Sorulan Sorular",
    ...faqItems.flatMap((q) => [`### ${q.question}`, q.answer, ""]),
    "## Dokümantasyon & Yasal Sayfalar",
    `- [Detaylı AI Özeti (llms-full.txt)](${profileMeta.domain}/llms-full.txt)`,
    `- [Gizlilik Politikası](${profileMeta.domain}/gizlilik-politikasi)`,
    `- [Çerez Politikası](${profileMeta.domain}/cerez-politikasi)`,
    `- [Kullanım Koşulları](${profileMeta.domain}/kullanim-kosullari)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
