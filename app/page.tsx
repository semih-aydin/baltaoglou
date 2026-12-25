import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandTicker from "@/components/BrandTicker";
import About from "@/components/About";
import OriginStory from "@/components/OriginStory";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import Timeline from "@/components/Timeline";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import {
  aboutData,
  faqItems,
  featureProject,
  portfolioProjects,
  profileMeta,
  seoData,
} from "@/lib/profile-data";

const pageGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${profileMeta.domain}/#profilepage`,
      url: profileMeta.domain,
      name: profileMeta.title,
      description: profileMeta.description,
      inLanguage: "tr-TR",
      dateCreated: "2026-01-01",
      dateModified: seoData.lastUpdated,
      isPartOf: { "@id": `${profileMeta.domain}/#website` },
      about: { "@id": `${profileMeta.domain}/#person` },
      mainEntity: { "@id": `${profileMeta.domain}/#person` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${profileMeta.domain}/emre-pp.jpg`,
      },
      breadcrumb: { "@id": `${profileMeta.domain}/#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${profileMeta.domain}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Ana Sayfa",
          item: profileMeta.domain,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${profileMeta.domain}/#faq`,
      url: `${profileMeta.domain}/#sss`,
      inLanguage: "tr-TR",
      isPartOf: { "@id": `${profileMeta.domain}/#profilepage` },
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        "@id": `${profileMeta.domain}/#${item.id}`,
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${profileMeta.domain}/#projects`,
      name: "Emre Baltaoğlu Yayıncılık ve Medya Projeleri",
      numberOfItems: 1 + portfolioProjects.length,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "CreativeWork",
            name: `${featureProject.title} — ${featureProject.subtitle}`,
            description: featureProject.description,
            url: featureProject.href,
            creator: { "@id": `${profileMeta.domain}/#person` },
          },
        },
        ...portfolioProjects.map((project, idx) => ({
          "@type": "ListItem",
          position: idx + 2,
          item: {
            "@type": project.id === "socrates-gp" ? "PodcastSeries" : "CreativeWork",
            name: `${project.title} — ${project.subtitle}`,
            description: project.description,
            url: project.href,
            creator: { "@id": `${profileMeta.domain}/#person` },
          },
        })),
      ],
    },
    {
      "@type": "VideoObject",
      "@id": `${profileMeta.domain}/#hero-video`,
      name: `${profileMeta.name} — Motor Sporları Yayıncılığı Tanıtım Kesiti`,
      description: aboutData.bio,
      thumbnailUrl: `${profileMeta.domain}/baltaogluredbull.jpg`,
      contentUrl: `${profileMeta.domain}/Baltaoglouvideolitehandbrak.mp4`,
      uploadDate: "2026-01-01",
      inLanguage: "tr-TR",
      creator: { "@id": `${profileMeta.domain}/#person` },
    },
  ],
};

/*
  Renk Ritmi (koyu/açık/koyu alternation):
  Hero        → KOYU  (#050505) — tam ekran video
  Ticker      → KOYU  (#050505) — geçiş bandı
  About       → KOYU  (#050505) — sayılar + bağlam
  OriginStory → AÇIK  (#FAFAFA) — yatay hikâye
  Portfolio   → KOYU  (#050505) — proje grid
  Testimonials→ BEYAZ (#FFFFFF) — öne çıkan yayınlar
  Timeline    → AÇIK  (#FAFAFA) — kariyer listesi
  Faq         → BEYAZ (#FFFFFF) — AEO sıkça sorulan sorular
  Footer      → KOYU  (#0A0A0A) — kapanış
*/
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageGraphJsonLd) }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BrandTicker />
        <About />
        <OriginStory />
        <Portfolio />
        <Testimonials />
        <Timeline />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
