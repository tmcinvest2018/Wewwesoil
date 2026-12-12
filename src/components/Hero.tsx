import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { ArrowRight, MessageCircle, Sprout } from 'lucide-react';
import heroGroveImg from '../assets/images/hero_agourai_grove_1797029847596.jpg';

export const Hero = () => {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';
  const [imgError, setImgError] = useState(false);

  const whatsappUrl = `https://wa.me/${t.brand.whatsappNumber}?text=${encodeURIComponent(
    `Hallo ${t.brand.name}, ik wil graag een bestelling plaatsen of meer informatie ontvangen.`
  )}`;

  return (
    <section className="pt-28 pb-16 lg:pt-36 lg:pb-24 bg-[#F7F3EC] text-[#1F241B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch ${
            isRtl ? 'dir-rtl' : ''
          }`}
        >
          {/* Left Column: Editorial Headline & Direct Actions */}
          <div
            className={`lg:col-span-6 flex flex-col justify-center ${
              isRtl ? 'text-right' : 'text-left'
            }`}
          >
            <p className="text-xs sm:text-sm font-medium text-[#5C6354] tracking-wide mb-4">
              {t.hero.kicker}
            </p>

            <h1 className="font-serif text-balance text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-[#1F241B]">
              {t.hero.title}
            </h1>

            <p className="text-base sm:text-lg font-semibold text-[#2F4226] mt-4">
              {t.hero.tagline}
            </p>

            <p className="text-sm sm:text-base text-[#5C6354] max-w-xl mt-4 leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div
              className={`flex flex-wrap items-center gap-3.5 mt-8 ${
                isRtl ? 'flex-row-reverse justify-end' : ''
              }`}
            >
              <a
                href="#menu"
                className="inline-flex items-center gap-2 bg-[#2F4226] hover:bg-[#24341D] text-[#FDFBF7] px-6 py-3 rounded-lg font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.hero.menuBtn}</span>
                <ArrowRight size={16} className={isRtl ? 'rotate-180' : ''} />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#FDFBF7] hover:bg-[#EFE8DC] text-[#1F241B] px-6 py-3 rounded-lg font-semibold text-sm border border-[#DDD5C7] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle size={16} className="text-[#2F4226]" />
                <span>{t.hero.whatsappBtn}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Agourai Olive Grove Photography */}
          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[360px] rounded-xl overflow-hidden border border-[#DDD5C7] bg-[#EFE8DC]">
              {!imgError ? (
                <img
                  src={heroGroveImg}
                  alt="Olijfgaarden in de bergen van Agourai, regio Meknes, Marokko"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFE8DC] to-[#DDD5C7]">
                  <Sprout size={36} className="text-[#2F4226] mb-3" />
                  <p className="font-serif text-xl font-semibold text-[#1F241B]">
                    {t.brand.name}
                  </p>
                  <p className="text-xs text-[#5C6354] mt-1">{t.brand.origin}</p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#FDFBF7]/90">
                  <span className="font-medium">{t.brand.origin}</span>
                  <span>
                    {t.brand.domain} · {t.brand.phoneDisplay}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Harvest Highlights Strip */}
        <div
          className={`grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-8 border-t border-[#DDD5C7] ${
            isRtl ? 'dir-rtl text-right' : ''
          }`}
        >
          {t.hero.highlights.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <span className="block font-serif text-2xl sm:text-3xl font-semibold text-[#2F4226] tabular-nums">
                {item.value}
              </span>
              <span className="block text-xs sm:text-sm text-[#5C6354]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
