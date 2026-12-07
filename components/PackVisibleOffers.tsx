"use client";

import { Container } from "@/components/ui";
import {
  launchPriceTerms,
  packVisibleOffers,
  packVisibleTitle,
  starterOffers,
  starterOffersTitle,
  uiStrings,
} from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

export default function PackVisibleOffers() {
  const { lang } = useLanguage();

  return (
    <section className="py-20 bg-bone">
      <Container>
        <h2 className="font-display text-[28px] sm:text-[32px] text-indigo mb-8">
          {packVisibleTitle[lang]}
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          {packVisibleOffers.map((offer) => (
            <article key={offer.title.en} className="border border-line bg-paper p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-[20px] text-indigo leading-snug">
                  {offer.title[lang]}
                </h3>
                {offer.recommended && (
                  <span className="inline-flex shrink-0 border border-clay/30 px-2 py-0.5 font-utility text-[10px] uppercase tracking-wide text-clay">
                    {uiStrings.badges.recommended[lang]}
                  </span>
                )}
              </div>
              <p className="mt-4 text-[14px] text-ink/70 leading-relaxed">
                {offer.detail[lang]}
              </p>
              <div className="mt-6 flex flex-wrap items-baseline gap-2">
                <span className="text-[13px] text-ink/50 line-through">
                  {offer.regular[lang]}
                </span>
                <span className="text-[15px] font-bold text-green-700">
                  {offer.launch[lang]}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 border-t border-line pt-6">
          <h3 className="font-display text-[22px] text-indigo mb-4">
            {starterOffersTitle[lang]}
          </h3>
          <ul className="space-y-3">
            {starterOffers.map((offer) => (
              <li
                key={offer.title.en}
                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-line/70 pb-3 text-[14px]"
              >
                <span className="text-ink/75">{offer.title[lang]}</span>
                <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
                  <span className="text-[12px] text-ink/50 line-through">
                    {offer.regular[lang]}
                  </span>
                  <span className="font-bold text-green-700">
                    {offer.launch[lang]}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5 text-[12px] text-ink/60 leading-relaxed">
          {launchPriceTerms[lang]}
        </p>
      </Container>
    </section>
  );
}
