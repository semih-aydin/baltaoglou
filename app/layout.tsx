import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profileMeta, seoData, socialLinks } from "@/lib/profile-data";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profileMeta.domain),
  alternates: {
    canonical: "/",
    languages: {
      "tr-TR": "/",
    },
    types: {
      "text/plain": "/llms.txt",
    },
  },
  title: {
    default: profileMeta.title,
    template: `%s — ${profileMeta.name}`,
  },
  description: profileMeta.description,
  keywords: seoData.keywords,
  authors: [{ name: profileMeta.name, url: profileMeta.domain }],
  creator: profileMeta.name,
  publisher: profileMeta.name,
  category: "Sports & Motorsports Broadcasting",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: profileMeta.title,
    description: profileMeta.description,
    url: profileMeta.domain,
    siteName: profileMeta.name,
    locale: "tr_TR",
    type: "profile",
    firstName: "Emre",
    lastName: "Baltaoğlu",
    username: "baltaoglou",
  },
  twitter: {
    card: "summary_large_image",
    title: profileMeta.title,
    description: profileMeta.description,
    creator: "@baltaoglou",
    site: "@baltaoglou",
  },
};

const siteGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${profileMeta.domain}/#website`,
      url: profileMeta.domain,
      name: profileMeta.name,
      alternateName: profileMeta.brandMark,
      description: profileMeta.description,
      inLanguage: "tr-TR",
      publisher: { "@id": `${profileMeta.domain}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${profileMeta.domain}/#person`,
      name: profileMeta.name,
      alternateName: seoData.alternateNames,
      url: profileMeta.domain,
      mainEntityOfPage: { "@id": `${profileMeta.domain}/#profilepage` },
      image: {
        "@type": "ImageObject",
        url: `${profileMeta.domain}/emre-pp.jpg`,
        width: 900,
        height: 900,
        caption: `${profileMeta.name} — ${profileMeta.jobTitle}`,
      },
      email: `mailto:${profileMeta.email}`,
      jobTitle: profileMeta.jobTitle,
      description: profileMeta.description,
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: seoData.alumniOf,
      },
      nationality: {
        "@type": "Country",
        name: "Türkiye",
      },
      knowsLanguage: ["tr", "en"],
      knowsAbout: seoData.knowsAbout,
      worksFor: [
        {
          "@type": "Organization",
          name: "Socrates Dergi",
          url: "https://www.youtube.com/@SocratesDergi",
        },
        { "@type": "Organization", name: "Rafine TV" },
      ],
      affiliation: [
        {
          "@type": "Organization",
          name: "Servus TV",
          url: "https://www.servustv.com/sport/",
        },
        {
          "@type": "Organization",
          name: "Red Bull TV",
          url: "https://www.redbull.com/int-en/redbull-tv",
        },
        {
          "@type": "Organization",
          name: "Diabolica",
          url: "https://www.youtube.com/@DiabolicaYT",
        },
        { "@type": "Organization", name: "Motorsport.com Türkiye" },
        { "@type": "Organization", name: "FUT Esports" },
      ],
      sameAs: [
        ...socialLinks.map((s) => s.href),
        profileMeta.linktree,
        "https://www.youtube.com/@DiabolicaYT",
        "https://www.instagram.com/dia8olica/",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geist.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAFAFA] text-[#0A0A0A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraphJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
