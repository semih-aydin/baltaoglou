import type { Metadata } from "next";
import Link from "next/link";
import { profileMeta } from "@/lib/profile-data";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  description: `${profileMeta.name} resmi web sitesi çerez kullanımı, harici platform bağlantıları ve tarayıcı çerez kontrolü bilgilendirmesi.`,
  alternates: {
    canonical: "/cerez-politikasi",
  },
  openGraph: {
    title: `Çerez Politikası — ${profileMeta.name}`,
    description: `${profileMeta.name} resmi web sitesi çerez politikası bilgilendirmesi.`,
    url: `${profileMeta.domain}/cerez-politikasi`,
    siteName: profileMeta.name,
    locale: "tr_TR",
    type: "website",
  },
};

export default function CookiePolicy() {
  return (
    <main className="bg-[#FAFAFA] min-h-screen py-20 px-6 md:px-12 lg:px-20 text-[#0A0A0A]">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center min-h-[44px] text-xs font-bold uppercase tracking-widest text-[#1D4ED8] hover:text-[#0A0A0A] transition-colors duration-200"
        >
          ← Ana Sayfa
        </Link>
        <h1 className="font-extrabold text-4xl md:text-5xl tracking-tight leading-none mt-6 mb-4">
          Çerez Politikası
        </h1>
        <p className="text-xs text-[#52525B] font-mono tracking-widest uppercase mb-12">
          Son Güncelleme: 24 Aralık 2026
        </p>

        <div className="space-y-8 text-sm leading-relaxed text-[#3F3F46]">
          <section>
            <h2 className="text-lg font-bold text-[#0A0A0A] mb-3">1. Çerez (Cookie) Nedir?</h2>
            <p>
              Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınız tarafından cihazınıza kaydedilen küçük metin dosyalarıdır.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0A0A0A] mb-3">2. Sitede Çerez Kullanımı</h2>
            <p>
              Bu portfolyo web sitesi şu anda üçüncü taraf reklam, hedefleme veya analitik çerezi kullanmamaktadır. Yalnızca bağlantılara tıklayarak ulaştığınız harici platformlar (YouTube, Spotify, X, Instagram vb.) kendi çerez politikaları kapsamında çerez kullanabilir.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0A0A0A] mb-3">3. Çerezleri Nasıl Kontrol Edebilirsiniz?</h2>
            <p>
              Kullandığınız web tarayıcısı üzerinden çerez tercihlerinizi yönetme, mevcut çerezleri silme veya yeni çerezlerin kaydedilmesini tamamen engelleme hakkına sahipsiniz. Tarayıcınızın ayarlar menüsünden gizlilik ve güvenlik seçeneklerini düzenleyerek çerezleri kontrol edebilirsiniz. Çerezleri engellemeniz durumunda, sitenin bazı özelliklerinin tam performansla çalışmayabileceğini hatırlatmak isteriz.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
