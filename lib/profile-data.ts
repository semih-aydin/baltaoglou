export type CareerCategory = "Tümü" | "Yayıncılık" | "Medya & Podcast" | "Espor & İçerik";

export interface CareerMilestone {
  year: string;
  month: string;
  title: string;
  description: string;
  accent: string;
  size: "sm" | "md" | "lg";
  category: Exclude<CareerCategory, "Tümü">;
}

export interface PortfolioProject {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  accentColor: string;
  href: string;
  span: 1 | 2;
  logoSrc?: string;
  logoCircle?: boolean;
  logoFullBleed?: boolean;
  bgImage: string;
  bgAlt: string;
  bgPosition?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BroadcastHighlight {
  platform: string;
  title: string;
  subtitle: string;
  href: string;
  accent: "blue" | "red";
}

export interface SocialProfile {
  id: "x" | "instagram" | "tiktok" | "youtube" | "kick" | "spotify" | "linkedin";
  name: string;
  handle: string;
  href: string;
}

export const profileMeta = {
  name: "Emre Baltaoğlu",
  brandMark: "BALTAOĞLU",
  domain: "https://emrebaltaoglu.com",
  email: "emrebaltaoglu1@gmail.com",
  linktree: "https://linktr.ee/emrebaltaoglu",
  title: "Emre Baltaoğlu — MotoGP & WorldSBK Spikeri, Motorsporları Yorumcusu",
  description:
    "Emre Baltaoğlu resmi web sitesi: Servus TV MotoGP Türkçe spikeri, Red Bull TV WorldSBK spikeri, Socrates Dergi, Rafine TV / High Limit yorumcusu ve Diabolica kurucusu.",
  jobTitle: "MotoGP & WorldSBK Spikeri, Motorsporları Yorumcusu",
};

export const seoData = {
  lastUpdated: "2026-12-25",
  alternateNames: ["baltaoglou", "Emre Baltaoglu", "Baltaoğlu"],
  alumniOf: "Anadolu Üniversitesi",
  knowsAbout: [
    "MotoGP",
    "WorldSBK",
    "Formula 1",
    "Toprak Razgatlıoğlu",
    "Deniz Öncü",
    "Motor Sporları Yayıncılığı",
    "Canlı Yarış Spikerliği",
    "Spor Podcast Yayıncılığı",
  ],
  keywords: [
    "Emre Baltaoğlu",
    "baltaoglou",
    "MotoGP Türkçe spiker",
    "WorldSBK spikeri",
    "Formula 1 yorumcusu",
    "Servus TV MotoGP Türkçe",
    "Red Bull TV WorldSBK",
    "Socrates Dergi motor sporları",
    "Socrates GP podcast",
    "Rafine TV High Limit",
    "Diabolica motor sporları",
    "motorsporları spikeri",
  ],
};

export const navLinks = [
  { label: "Hikâye", href: "#hikaye" },
  { label: "Projeler", href: "#projeler" },
  { label: "Yayınlar", href: "#yayinlar" },
  { label: "Kariyer", href: "#kariyer" },
  { label: "İletişim", href: "#iletisim" },
];

export const heroData = {
  eyebrow: "Türkiye'nin Motorsporları Sesi",
  roles: [
    "MotoGP & WorldSBK Spikeri",
    "Socrates Dergi & High Limit",
    "Motor Sporları Yorumcusu",
  ],
  stats: [
    { val: "47K", label: "Instagram" },
    { val: "42K", label: "X (Twitter)" },
    { val: "5Y+", label: "Red Bull" },
  ],
  tickerItems: [
    "Servus TV · MotoGP Türkçe Anlatım",
    "Red Bull TV · WorldSBK Spikerliği",
    "Socrates Dergi · Motor Sporları Yorumu",
    "High Limit · F1 & MotoGP Analiz",
    "Socrates GP · 2023 Spotify Podcast",
    "Diabolica · 2023–2026 Dijital Medya",
    "5 Yıl · Red Bull Türkiye İş Birliği",
    "Kick & YouTube · Canlı Yayınlar",
  ],
};

export const brandStripItems = [
  "SERVUS TV",
  "RED BULL TV",
  "MOTOGP",
  "WORLDSBK",
  "DIABOLICA",
  "SOCRATES DERGI",
  "SOCRATES GP",
  "HIGH LIMIT",
  "RED BULL TÜRKİYE",
  "RAFINE TV",
  "MOTORSPORT TR",
  "KICK",
  "YOUTUBE",
];

export const aboutData = {
  quote: "10 yıldır sosyal medya içerisinde içerik üreticiliği yapıyorum.",
  quoteAttribution: "— Emre Baltaoğlu, LinkedIn",
  bio: "Kariyerine 2016'da YouTube videolarıyla başladı; Eylül 2018'den itibaren Twitter'da yaptığı Formula 1 telsiz dublajlarıyla geniş bir motorsporları topluluğuna ulaştı. Servus TV'de MotoGP spikerliği ve Red Bull TV'de WorldSBK yorumculuğu yaparak motor sporlarının Türkçe sesi oldu. Socrates Dergi, Rafine TV / High Limit ve kurucusu olduğu Diabolica gibi mecralarda içerikler üretti.",
  photoCaption: "Red Bull Ring, Avusturya · Driving Experience",
  stats: [
    { value: 47, suffix: "K", label: "Instagram Takipçi", sublabel: "@baltaoglou" },
    { value: 42, suffix: "K", label: "X (Twitter) Takipçi", sublabel: "@baltaoglou · Eyl 2018'den beri" },
    { value: 5, suffix: "Y+", label: "Red Bull Türkiye", sublabel: "2020 — 2025" },
    { value: 420, suffix: "K+", label: "TikTok Beğeni", sublabel: "@baltaoglou" },
  ],
  positions: [
    { label: "Rafine TV", role: "Motor sporları Yorumcusu", active: true },
    { label: "Socrates Dergi", role: "Motor sporları Yorumcusu", active: true },
    { label: "Diabolica", role: "Kurucu", active: false },
    { label: "Servus TV", role: "MotoGP Spikeri", active: false },
    { label: "Red Bull TV", role: "WorldSBK Spikeri", active: false },
  ],
};

export interface OriginPanel {
  id: number;
  index: string;
  year: string;
  tag: string;
  accentColor: string;
  leftContent: {
    eyebrow: string;
    headline: [string, string];
    body: string;
  };
  rightContent:
    | {
        type: "milestone";
        badge: string;
        title: string;
        text: string;
        stats: { value: string; label: string }[];
      }
    | {
        type: "brand";
        brandName: string;
        brandSub: string;
        description: string;
        stats: { value: string; label: string }[];
      }
    | {
        type: "platforms";
        platforms: { name: string; role: string; iconKey: "tv" | "broadcast" | "mic" }[];
        stats: { value: string; label: string }[];
      };
}

export const originPanels: OriginPanel[] = [
  {
    id: 1,
    index: "01",
    year: "2018",
    tag: "BAŞLANGIÇ",
    accentColor: "#2563EB",
    leftContent: {
      eyebrow: "Sosyal Medya",
      headline: ["Telsiz kurgularından", "dijital topluluğa."],
      body: "Sosyal medyada motor sporları odaklı özgün video kurguları ve F1 pilotlarının telsiz konuşmalarını Türkçeye kazandırarak başladı. Kendi imkânlarıyla ürettiği bu içerikler, kısa sürede geniş bir motorsporları kitlesine ulaştı.",
    },
    rightContent: {
      type: "milestone",
      badge: "X (Twitter) · 2018",
      title: "Türkçe F1 Telsiz Kurguları",
      text: "2016'da YouTube'da başlayan yayın pratiği, Eylül 2018'den itibaren Twitter'da sıfır destekle üretilen F1 telsiz dublajlarıyla Türkiye motorsporları topluluğunun merkezine yerleşti.",
      stats: [
        { value: "Eyl 2018", label: "X'te İlk Telsiz Kurgusu" },
        { value: "2016+", label: "İçerik Üretimi" },
      ],
    },
  },
  {
    id: 2,
    index: "02",
    year: "2019",
    tag: "İNŞA",
    accentColor: "#DC2626",
    leftContent: {
      eyebrow: "Motorsport Türkiye & Diabolica",
      headline: ["Profesyonel editörlükten", "kendi medyasına."],
      body: "2019'da Motorsport.com Türkiye ekibine katılarak 2,5 yıl boyunca YouTube kanalındaki tüm içerikleri tek başına üretti. Ardından, motor sporları üzerine analizler sunan bağımsız dijital medya platformu Diabolica'yı hayata geçirdi.",
    },
    rightContent: {
      type: "brand",
      brandName: "DIABOLICA",
      brandSub: "Dijital Medya Platformu · 2023 – 2026",
      description:
        "Formula 1, MotoGP ve WorldSBK odaklı analizler, yarış sonu sohbetleri ve güncel haber kurgularıyla bağımsız motor sporları yayını.",
      stats: [
        { value: "2,5 Yıl", label: "Motorsport TR YouTube" },
        { value: "2023–2026", label: "Diabolica Kuruculuğu" },
      ],
    },
  },
  {
    id: 3,
    index: "03",
    year: "2023",
    tag: "YAYILMA",
    accentColor: "#2563EB",
    leftContent: {
      eyebrow: "Red Bull & Socrates GP",
      headline: ["Sektör ortaklıkları", "ve podcast yayıncılığı."],
      body: "Red Bull Türkiye ile 5 yıla yayılan içerik iş birliklerini sürdürdü. Ağustos–Aralık 2023 döneminde Socrates Dergi çatısı altında yorumculuğunu üstlendiği Socrates GP podcast'i ile Formula 1 gündemini dinleyicilere taşıdı.",
    },
    rightContent: {
      type: "milestone",
      badge: "Spotify & Red Bull",
      title: "Socrates GP & Pist Deneyimi",
      text: "Red Bull Ring'de Formula 4 pist deneyimi dahil marka iş birliklerinin yanında, Ağustos–Aralık 2023 döneminde Socrates GP podcast'inde düzenli Formula 1 yarış hafta sonu değerlendirmeleri sundu.",
      stats: [
        { value: "Ağu–Ara 2023", label: "Socrates GP Podcast" },
        { value: "5 Yıl+", label: "Red Bull İş Birliği" },
      ],
    },
  },
  {
    id: 4,
    index: "04",
    year: "2025",
    tag: "GLOBAL VE TV",
    accentColor: "#DC2626",
    leftContent: {
      eyebrow: "Televizyon ve Canlı Anlatım",
      headline: ["Türkiye'nin", "uluslararası sesi."],
      body: "Red Bull TV ekranlarında milli motosikletçi Toprak Razgatlıoğlu'nun WorldSBK şampiyonluk yarışlarının ve Avusturya merkezli Servus TV'de MotoGP canlı yayınlarının resmi Türkçe spikerliğini üstlendi.",
    },
    rightContent: {
      type: "platforms",
      platforms: [
        { name: "Servus TV", role: "MotoGP Canlı Anlatım Spikeri", iconKey: "tv" },
        { name: "Red Bull TV", role: "WorldSBK Canlı Yayın Spikeri", iconKey: "broadcast" },
        { name: "High Limit", role: "Rafine TV & YouTube Programı", iconKey: "mic" },
      ],
      stats: [
        { value: "Canlı Yayın", label: "Resmi TV Spikerliği" },
        { value: "Global", label: "Yayın Altyapısı" },
      ],
    },
  },
];

export const featureProject = {
  badge: "Uluslararası Yayın",
  region: "Avusturya · Red Bull GmbH",
  title: "Servus TV",
  subtitle: "MotoGP Türkçe Spikeri · Şubat 2026 – Mayıs 2026",
  description:
    "Red Bull'a ait Avusturya merkezli uluslararası spor kanalı. 2026 sezonunda MotoGP yarışlarının resmi Türkçe canlı anlatım spikerliğini üstlenerek Türk motorsporları sesini küresel sahneye taşıdı.",
  href: "https://www.servustv.com/sport/",
  logoSrc: "/servustv-logo-light.svg",
  bgImage: "/images/servus-motogp.jpg",
  bgAlt: "Red Bull Ring pistinde MotoGP yarış startı — Servus TV Türkçe canlı anlatım",
};

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "redbull-tv",
    tag: "2025 Sezonu",
    title: "Red Bull TV",
    subtitle: "WorldSBK Spikeri · Mart 2025 – Ekim 2025",
    description:
      "Toprak Razgatlıoğlu'nun WorldSBK şampiyonluk mücadelesinde Türkçe canlı yarış anlatımı.",
    accentColor: "#F87171",
    href: "https://www.redbull.com/int-en/redbull-tv",
    span: 2,
    logoSrc: "/red-bull-tv-logo.svg",
    bgImage: "/images/redbull-wsbk.jpg",
    bgAlt: "Toprak Razgatlıoğlu 2025 WorldSBK Fransa ayağında Türk bayrağıyla — Red Bull TV canlı yorumu",
    bgPosition: "center 35%",
  },
  {
    id: "diabolica",
    tag: "Kurucu · Eyl 2023 – Ağu 2026",
    title: "Diabolica",
    subtitle: "YouTube & Podcast · Eylül 2023 – Ağustos 2026",
    description:
      "Eylül 2023 – Ağustos 2026 döneminde Formula 1, MotoGP ve WorldSBK odaklı bağımsız analiz içerikleri üreten dijital platform.",
    accentColor: "#60A5FA",
    href: "https://www.youtube.com/@DiabolicaYT",
    span: 1,
    logoSrc: "/diabolica-logo.png",
    bgImage: "/images/diabolica-bg.jpg",
    bgAlt: "Diabolica motor sporları stüdyosu ve yayın masası",
    bgPosition: "82% center",
  },
  {
    id: "socrates-gp",
    tag: "2023 Sezonu",
    title: "Socrates GP",
    subtitle: "F1 Podcast · Ağustos 2023 – Aralık 2023",
    description:
      "Ağustos–Aralık 2023 döneminde Socrates Dergi çatısı altında hazırlanan Formula 1 yarış analiz podcast arşivi.",
    accentColor: "#F87171",
    href: "https://open.spotify.com/show/3TRf66y5fJZ02hkfvz4VWN",
    span: 1,
    logoSrc: "/socrateslogobg.jpg",
    logoFullBleed: true,
    logoCircle: true,
    bgImage: "/images/socrates-f1.jpg",
    bgAlt: "Singapur gece yarışında Formula 1 aracı — Socrates GP podcast arşivi",
    bgPosition: "65% center",
  },
  {
    id: "socrates-dergi",
    tag: "2026 – Günümüz",
    title: "Socrates Dergi",
    subtitle: "Motor Sporları Yorumcusu · Mart 2026 – Günümüz",
    description:
      "Socrates Dergi bünyesinde Formula 1, MotoGP ve motor sporları üzerine video içerikleri ve yarış değerlendirmeleri.",
    accentColor: "#F87171",
    href: "https://www.youtube.com/@SocratesDergi",
    span: 1,
    logoSrc: "/socrateslogobg.jpg",
    logoFullBleed: true,
    logoCircle: true,
    bgImage: "/images/socrates-dergi.jpg",
    bgAlt: "Silverstone pistinde Formula 1 yarışı — Socrates Dergi motor sporları içerikleri",
    bgPosition: "center 55%",
  },
  {
    id: "high-limit",
    tag: "Rafine TV · 2026",
    title: "High Limit",
    subtitle: "Motor Sporları Yorumcusu · Mayıs 2026 – Günümüz",
    description:
      "Kubilay Vergili ile F1, MotoGP, WorldSBK ve Türk pilotları ele alan haftalık motor sporları programı.",
    accentColor: "#60A5FA",
    href: "https://www.youtube.com/watch?v=kgDrSsTd4Co",
    span: 1,
    logoSrc: "/rafinegraybg.jpg",
    logoFullBleed: true,
    bgImage: "/images/highlimit-wrc.jpg",
    bgAlt: "WRC Sardunya Rallisi toprak etap geçişi — Rafine TV High Limit programı",
    bgPosition: "center 55%",
  },
  {
    id: "motorsport-tr",
    tag: "2019 – 2021 · 2,5 Yıl",
    title: "Motorsport.com Türkiye",
    subtitle: "YouTube İçerik Üreticisi & Editör · Mart 2019 – 2021",
    description:
      "2,5 yıl boyunca Motorsport.com Türkiye YouTube kanalındaki tüm video içeriklerini tek başına üretti.",
    accentColor: "#F87171",
    href: "https://www.youtube.com/@motorsportcomtr",
    span: 1,
    logoSrc: "/motorsport-tr-logo.jpg",
    logoFullBleed: true,
    logoCircle: true,
    bgImage: "/images/motorsport-tr.jpg",
    bgAlt: "Red Bull Ring pistinde Formula 1 aracı — Motorsport.com Türkiye YouTube içerikleri",
    bgPosition: "center center",
  },
];

export const broadcastHighlightsRow1: BroadcastHighlight[] = [
  {
    platform: "YouTube · High Limit",
    title: "Toprak Razgatlıoğlu, Deniz Öncü & F1 Gündemi",
    subtitle: "Kubilay Vergili ile High Limit #1 — Tam Bölüm",
    href: "https://www.youtube.com/watch?v=kgDrSsTd4Co",
    accent: "blue",
  },
  {
    platform: "YouTube · Socrates Dergi",
    title: "Socrates Dergi Motor Sporları Yayınları",
    subtitle: "Mart 2026'dan bu yana güncel yarış değerlendirmeleri ve yorumlar",
    href: "https://www.youtube.com/@SocratesDergi",
    accent: "blue",
  },
  {
    platform: "Spotify · Socrates GP",
    title: "Socrates GP Formula 1 Podcast Arşivi",
    subtitle: "Ağustos–Aralık 2023 dönemine ait F1 yarış analizi bölümleri",
    href: "https://open.spotify.com/show/3TRf66y5fJZ02hkfvz4VWN",
    accent: "blue",
  },
  {
    platform: "YouTube · Diabolica",
    title: "Diabolica Resmi YouTube Arşivi",
    subtitle: "2023–2026 döneminde üretilen F1, MotoGP ve WorldSBK video analizleri",
    href: "https://www.youtube.com/@DiabolicaYT",
    accent: "blue",
  },
  {
    platform: "YouTube · Kişisel Kanal",
    title: "Emre Baltaoğlu Resmi Kanal",
    subtitle: "Yarış değerlendirmeleri, rehberler ve özel analizler",
    href: "https://www.youtube.com/@BaltaogluEmre",
    accent: "blue",
  },
];

export const broadcastHighlightsRow2: BroadcastHighlight[] = [
  {
    platform: "Servus TV · MotoGP",
    title: "MotoGP Türkçe Canlı Yayın Anlatımı",
    subtitle: "Avusturya merkezli uluslararası yayın akışı (Şub–May 2026)",
    href: "https://www.servustv.com/sport/",
    accent: "red",
  },
  {
    platform: "Red Bull TV · WorldSBK",
    title: "WorldSBK Şampiyonluk Yarışları Türkçe Yorum",
    subtitle: "2025 sezonu Toprak Razgatlıoğlu canlı yarış yayınları",
    href: "https://www.redbull.com/int-en/redbull-tv",
    accent: "red",
  },
  {
    platform: "Kick · Canlı Yayın",
    title: "EmreBaltaoglu Canlı Yayın Kanalı",
    subtitle: "Yarış izleme partileri, simülasyon ve topluluk sohbetleri",
    href: "https://kick.com/emrebaltaoglu",
    accent: "red",
  },
  {
    platform: "Instagram · Diabolica",
    title: "Diabolica Motor Sporları Arşivi",
    subtitle: "Yarış günlerinden notlar, kısa videolar ve kurgular",
    href: "https://www.instagram.com/dia8olica/",
    accent: "red",
  },
  {
    platform: "YouTube · Motorsport.com Türkiye",
    title: "Motorsport.com Türkiye YouTube Arşivi",
    subtitle: "2,5 yıl boyunca kanalın tüm video içerikleri tek başına üretildi",
    href: "https://www.youtube.com/@motorsportcomtr",
    accent: "red",
  },
];

export const careerTimeline: CareerMilestone[] = [
  {
    year: "2016",
    month: "Şubat",
    title: "YouTube Serüveni",
    description:
      "YouTube kanalı üzerinden motor sporları ve yarış oyunları odaklı içerikler üreterek dijital yayıncılığa adım attı. (Şubat 2016 – Devam Ediyor)",
    accent: "#DC2626",
    size: "sm",
    category: "Medya & Podcast",
  },
  {
    year: "2019",
    month: "Mart",
    title: "Motorsport.com Türkiye",
    description:
      "Motorsport.com Türkiye bünyesinde içerik üreticisi ve editör olarak yer aldı; 2,5 yıl boyunca YouTube kanalındaki tüm video içeriklerini tek başına üretti. (Mart 2019 – 2021)",
    accent: "#52525B",
    size: "sm",
    category: "Medya & Podcast",
  },
  {
    year: "2020",
    month: "Ağustos",
    title: "Twitch Yayınları",
    description:
      "Twitch platformunda düzenli canlı yayınlar gerçekleştirerek topluluğunu büyüttü. (Ağustos 2020 – Ekim 2023)",
    accent: "#52525B",
    size: "sm",
    category: "Espor & İçerik",
  },
  {
    year: "2021",
    month: "Mart",
    title: "Oxygen Esports",
    description:
      "Oxygen Esports bünyesinde dijital içerik üreticisi olarak espor ve motor sporları projeleri yürüttü. (Mart 2021 – Ekim 2021)",
    accent: "#52525B",
    size: "sm",
    category: "Espor & İçerik",
  },
  {
    year: "2022",
    month: "Haziran",
    title: "FUT Esports",
    description:
      "Türkiye'nin önde gelen espor kulüplerinden FUT Esports bünyesinde içerik üreticisi (Talent) olarak yer aldı. (Haziran 2022 – Temmuz 2023)",
    accent: "#2563EB",
    size: "sm",
    category: "Espor & İçerik",
  },
  {
    year: "2023",
    month: "Ağustos",
    title: "Socrates Dergi — Socrates GP",
    description:
      "Socrates Dergi çatısı altında yayınlanan Socrates GP podcast serisinde Formula 1 yarış analizleri sundu. (Ağustos 2023 – Aralık 2023)",
    accent: "#DC2626",
    size: "sm",
    category: "Medya & Podcast",
  },
  {
    year: "2023",
    month: "Eylül",
    title: "Diabolica'nın Kuruluşu",
    description:
      "Formula 1, MotoGP ve WorldSBK odaklı yayınlar yapan bağımsız dijital medya platformu Diabolica'yı kurdu ve Ağustos 2026'ya kadar yönetti. (Eylül 2023 – Ağustos 2026)",
    accent: "#2563EB",
    size: "lg",
    category: "Medya & Podcast",
  },
  {
    year: "2025",
    month: "Mart",
    title: "Red Bull TV",
    description:
      "Red Bull TV WorldSBK Türkçe spikeri olarak milli sporcu Toprak Razgatlıoğlu'nun yarışlarını canlı anlattı. (Mart 2025 – Ekim 2025)",
    accent: "#DC2626",
    size: "md",
    category: "Yayıncılık",
  },
  {
    year: "2026",
    month: "Şubat",
    title: "Servus TV — MotoGP Spikeri",
    description:
      "Avusturya merkezli uluslararası spor kanalı Servus TV'de MotoGP yarışlarının resmi Türkçe canlı anlatım spikerliğini üstlendi. (Şubat 2026 – Mayıs 2026)",
    accent: "#2563EB",
    size: "lg",
    category: "Yayıncılık",
  },
  {
    year: "2026",
    month: "Mart",
    title: "Socrates Dergi — Motor Sporları Yorumcusu",
    description:
      "Socrates Dergi bünyesinde içerik üreticisi ve motor sporları yorumcusu olarak güncel yarış değerlendirmeleri sunmaktadır. (Mart 2026 – Devam Ediyor)",
    accent: "#DC2626",
    size: "md",
    category: "Medya & Podcast",
  },
  {
    year: "2026",
    month: "Mayıs",
    title: "Rafine TV — Motor Sporları Yorumcusu",
    description:
      "Rafine TV çatısı altında Kubilay Vergili ile F1, MotoGP ve motor sporları analiz programı High Limit'in yorumculuğunu üstlendi. (Mayıs 2026 – Devam Ediyor)",
    accent: "#2563EB",
    size: "lg",
    category: "Yayıncılık",
  },
];

export const socialLinks: SocialProfile[] = [
  { id: "x", name: "Twitter / X", handle: "@baltaoglou", href: "https://x.com/baltaoglou" },
  { id: "instagram", name: "Instagram", handle: "@baltaoglou", href: "https://www.instagram.com/baltaoglou/" },
  { id: "tiktok", name: "TikTok", handle: "@baltaoglou", href: "https://www.tiktok.com/@baltaoglou" },
  { id: "youtube", name: "YouTube", handle: "@BaltaogluEmre", href: "https://www.youtube.com/@BaltaogluEmre" },
  { id: "kick", name: "Kick", handle: "emrebaltaoglu", href: "https://kick.com/emrebaltaoglu" },
  { id: "spotify", name: "Spotify", handle: "Socrates GP", href: "https://open.spotify.com/show/3TRf66y5fJZ02hkfvz4VWN" },
  { id: "linkedin", name: "LinkedIn", handle: "Emre Baltaoğlu", href: "https://www.linkedin.com/in/emre-baltaoglu-0b13b618b/" },
];

export const faqItems: FaqItem[] = [
  {
    id: "emre-baltaoglu-kimdir",
    question: "Emre Baltaoğlu kimdir?",
    answer:
      "Emre Baltaoğlu; Servus TV'de MotoGP spikerliği ve Red Bull TV'de WorldSBK yorumculuğu yapmış, Anadolu Üniversitesi mezunu Türk motorsporları yayıncısı ve içerik üreticisidir. 2016'da YouTube ile başladığı dijital kariyerinde Motorsport.com Türkiye YouTube kanalında 2,5 yıl boyunca tüm içerikleri tek başına üretti; Eylül 2023–Ağustos 2026 arasında Diabolica'yı yönetti ve aktif olarak Socrates Dergi ile Rafine TV bünyesinde yorumculuk yapmaktadır.",
  },
  {
    id: "hangi-kanallar-ve-programlar",
    question: "Emre Baltaoğlu hangi TV kanalları ve programlarda yer aldı?",
    answer:
      "2025 sezonunda (Mart–Ekim 2025) Red Bull TV'de Toprak Razgatlıoğlu'nun WorldSBK yarışlarını Türkçe anlattı. Şubat–Mayıs 2026 döneminde Avusturya merkezli Servus TV'de MotoGP Türkçe spikerliği yaptı. Ağustos–Aralık 2023 döneminde Socrates GP podcast'inde yer aldı; Mart 2026'dan bu yana Socrates Dergi'de motor sporları yorumculuğu, Mayıs 2026'dan itibaren de Rafine TV'de Kubilay Vergili ile High Limit programını sürdürmektedir.",
  },
  {
    id: "socrates-gp-ve-high-limit-nereden-izlenir",
    question: "Socrates Dergi, High Limit ve Socrates GP yayınlarını nereden takip edebilirim?",
    answer:
      "Güncel Socrates Dergi motor sporları içerikleri @SocratesDergi YouTube kanalında, Kubilay Vergili ile hazırlanan High Limit programı ise Rafine TV YouTube kanalında yayınlanmaktadır. Ağustos–Aralık 2023 dönemine ait Socrates GP Formula 1 podcast arşivine Spotify üzerinden ulaşılabilir.",
  },
  {
    id: "diabolica-nedir",
    question: "Diabolica nedir ve hangi dönemde yönetildi?",
    answer:
      "Diabolica, Eylül 2023'te Emre Baltaoğlu tarafından kurulan ve Ağustos 2026'ya kadar yönetilen bağımsız dijital motor sporları medya platformudur. Formula 1, MotoGP ve WorldSBK başlıklarında yarış sonu değerlendirmeleri ve analiz içerikleri YouTube (@DiabolicaYT) ile Instagram (@dia8olica) üzerinden paylaşılmıştır.",
  },
  {
    id: "sosyal-medya-ve-iletisim",
    question: "Canlı yayınlar, sosyal medya ve iş birliği iletişimi nasıl yapılır?",
    answer:
      "Emre Baltaoğlu canlı yayınlarını Kick (kick.com/emrebaltaoglu) ve YouTube (@BaltaogluEmre) üzerinden sürdürmekte; günlük paylaşımlarını X, Instagram ve TikTok'ta @baltaoglou kullanıcı adıyla yapmaktadır. Yayın, medya ve sponsorluk teklifleri için doğrudan emrebaltaoglu1@gmail.com adresinden iletişime geçilebilir.",
  },
];

export const footerQuickLinks = [
  { label: "Hikâye", href: "#hikaye" },
  { label: "Projeler", href: "#projeler" },
  { label: "Yayınlar", href: "#yayinlar" },
  { label: "Kariyer", href: "#kariyer" },
  { label: "Merak Edilenler", href: "#sss" },
];
