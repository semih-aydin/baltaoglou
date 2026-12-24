import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profileMeta, socialLinks } from "@/lib/profile-data";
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
  },
  title: profileMeta.title,
  description: profileMeta.description,
  keywords: [
    "Emre Baltaoğlu",
    "MotoGP spiker",
    "WorldSBK yorumcusu",
    "Formula 1 yorumcusu",
    "Servus TV",
    "Red Bull TV",
    "motorsporları",
    "Socrates GP",
    "Diabolica",
    "High Limit",
  ],
  authors: [{ name: profileMeta.name }],
  openGraph: {
    title: profileMeta.title,
    description: profileMeta.description,
    url: profileMeta.domain,
    siteName: profileMeta.name,
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: profileMeta.title,
    description: profileMeta.description,
    creator: "@baltaoglou",
  },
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
        {/* JSON-LD Structured Data for Google SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profileMeta.name,
              url: profileMeta.domain,
              image: `${profileMeta.domain}/emre-pp.jpg`,
              jobTitle: profileMeta.jobTitle,
              worksFor: [
                { "@type": "Organization", name: "Socrates Dergi" },
                { "@type": "Organization", name: "Rafine TV" },
                { "@type": "Organization", name: "Diabolica" },
              ],
              sameAs: socialLinks.map((s) => s.href),
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
