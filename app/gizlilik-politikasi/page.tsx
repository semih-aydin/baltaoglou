import type { Metadata } from "next";
import Link from "next/link";
import { profileMeta } from "@/lib/profile-data";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: `${profileMeta.name} resmi portfolyo web sitesi gizlilik politikası, sunucu günlükleri, iletişim verileri ve KVKK hakları hakkında bilgilendirme.`,
  alternates: {
    canonical: "/gizlilik-politikasi",
  },
  openGraph: {
    title: `Gizlilik Politikası — ${profileMeta.name}`,
    description: `${profileMeta.name} resmi web sitesi gizlilik politikası ve KVKK bilgilendirmesi.`,
    url: `${profileMeta.domain}/gizlilik-politikasi`,
    siteName: profileMeta.name,
    locale: "tr_TR",
    type: "website",
  },
};

export default function PrivacyPolicy() {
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
          Gizlilik Politikası
        </h1>
        <p className="text-xs text-[#52525B] font-mono tracking-widest uppercase mb-12">
          Son Güncelleme: 24 Aralık 2026
        </p>

        <div className="space-y-8 text-sm leading-relaxed text-[#3F3F46]">
          <section>
            <h2 className="text-lg font-bold text-[#0A0A0A] mb-3">1. Giriş</h2>
            <p>
              Bu Gizlilik Politikası, Emre Baltaoğlu kişisel portfolyo web sitesi (site) üzerinden ziyaretçilerimizin gizliliğini korumak amacıyla hazırlanmıştır. Web sitemizi ziyaret ederken hangi verilerin işlendiğini ve gizliliğinizin nasıl güvence altına alındığını burada bulabilirsiniz.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0A0A0A] mb-3">2. Toplanan Veriler</h2>
            <p>
              Bu web sitesi, doğrudan üyelik sistemi, form veya reklam/analitik takip kodu barındırmaz ve ziyaretçilerden zorunlu kişisel veri talep etmez. Ancak aşağıdaki durumlarda veri akışı gerçekleşebilir:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>
                <strong>İletişim Talepleri:</strong> Sitede yer alan e-posta adresi (emrebaltaoglu1@gmail.com) veya sosyal medya kanalları üzerinden bizimle iletişime geçtiğinizde, paylaştığınız e-posta adresi ve mesaj içeriği talebinize yanıt vermek amacıyla işlenir.
              </li>
              <li>
                <strong>Sunucu Günlükleri:</strong> Barındırma altyapısı tarafından güvenlik ve erişilebilirlik amacıyla standart teknik erişim kayıtları (IP adresi, tarayıcı bilgisi, erişim zamanı) kısa süreli işlenebilir.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0A0A0A] mb-3">3. Verilerin Saklanması ve Paylaşılması</h2>
            <p>
              Bizimle doğrudan paylaştığınız iletişim verileri, yasal bir zorunluluk olmadığı sürece üçüncü taraflarla kesinlikle paylaşılmaz, satılmaz veya kiralanmaz. Toplanan anonim analitik veriler yalnızca sitenin teknik altyapısını optimize etmek amacıyla kullanılır.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0A0A0A] mb-3">4. Üçüncü Taraf Bağlantıları</h2>
            <p>
              Sitemiz; Servus TV, Red Bull TV, Spotify, YouTube ve diğer harici sosyal medya kanallarına bağlantılar (linkler) içermektedir. Bu harici sitelerin kendilerine ait gizlilik politikaları bulunmaktadır ve bu siteler üzerinde gerçekleşen işlemlerinizden Emre Baltaoğlu veya site geliştiricisi sorumlu tutulamaz.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0A0A0A] mb-3">5. Haklarınız</h2>
            <p>
              Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında, bizimle iletişime geçerek hakkınızda saklanan herhangi bir veri olup olmadığını sorgulama, yanlış verilerin düzeltilmesini talep etme veya tüm verilerinizin silinmesini isteme hakkına sahipsiniz.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
