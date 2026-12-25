import { faqItems, profileMeta } from "@/lib/profile-data";

export default function Faq() {
  return (
    <section
      id="sss"
      aria-labelledby="sss-baslik"
      className="py-20 md:py-28 bg-white border-t border-[#E4E4E7]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14 md:mb-16 items-end">
          <div>
            <p className="eyebrow mb-4">Merak Edilenler</p>
            <h2
              id="sss-baslik"
              className="font-extrabold text-[#0A0A0A] leading-[0.94] tracking-[-0.035em]"
              style={{ fontSize: "clamp(2.4rem, 5vw, 4.5rem)" }}
            >
              Sıkça Sorulan
              <br />
              <span className="text-[#71717A]">Sorular.</span>
            </h2>
          </div>
          <p className="text-[#52525B] text-base leading-relaxed md:max-w-sm">
            {profileMeta.name}&apos;nun yayıncılık geçmişi, aktif programları ve iletişim kanalları hakkında kısa yanıtlar.
          </p>
        </div>

        <dl className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
          {faqItems.map((item, idx) => (
            <div
              key={item.id}
              id={item.id}
              className="py-7 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <dt className="md:col-span-5 flex items-baseline gap-4">
                <span className="text-xs font-mono font-semibold text-[#1D4ED8] tabular-nums flex-shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[#0A0A0A] font-bold text-base md:text-lg leading-snug tracking-tight">
                  {item.question}
                </h3>
              </dt>
              <dd className="md:col-span-7 text-[#52525B] text-sm md:text-base leading-[1.75]">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
