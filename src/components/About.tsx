import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { Leaf } from 'lucide-react';
import aboutOilImg from '../assets/images/about_cold_press_oil_1797029848210.jpg';

export const About = () => {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="py-20 bg-[#F7F3EC] text-[#1F241B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Split */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-14 ${
            isRtl ? 'dir-rtl' : ''
          }`}
        >
          {/* Left: Artisanal Cold Press Photo */}
          <div className="lg:col-span-5">
            <div className="h-72 sm:h-96 lg:h-full min-h-[320px] rounded-xl overflow-hidden border border-[#DDD5C7] bg-[#EFE8DC]">
              {!imgError ? (
                <img
                  src={aboutOilImg}
                  alt="Koud geperste extra vierge olijfolie van WEWWES uit Agourai"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <Leaf size={32} className="text-[#2F4226] mb-2" />
                  <p className="font-serif text-lg font-semibold text-[#1F241B]">
                    {t.about.kicker}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Editorial Narrative */}
          <div
            className={`lg:col-span-7 flex flex-col justify-center ${
              isRtl ? 'text-right' : 'text-left'
            }`}
          >
            <p className="text-xs font-medium uppercase tracking-wider text-[#5C6354] mb-3">
              {t.about.kicker}
            </p>
            <h2 className="font-serif text-balance text-3xl sm:text-4xl font-semibold text-[#1F241B] leading-tight mb-5">
              {t.about.title}
            </h2>
            <p className="text-sm sm:text-base text-[#5C6354] leading-relaxed mb-4 max-w-2xl">
              {t.about.content}
            </p>
            <p className="text-sm sm:text-base text-[#5C6354] leading-relaxed max-w-2xl">
              {t.about.secondaryContent}
            </p>

            <div className="mt-8 pt-6 border-t border-[#DDD5C7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-[#1F241B]">
                  {t.about.harvestTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C6354] mt-0.5">
                  {t.about.harvestDesc}
                </p>
              </div>
              <a
                href="#menu"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#2F4226] hover:bg-[#24341D] text-[#FDFBF7] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                {t.hero.menuBtn}
              </a>
            </div>
          </div>
        </div>

        {/* 4 Editorial Pillars */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ${
            isRtl ? 'dir-rtl text-right' : ''
          }`}
        >
          {t.about.pillars.map((pillar, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-[#FDFBF7] border border-[#DDD5C7] flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-medium text-[#A67B38] tabular-nums">
                  0{index + 1}.
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#1F241B] mt-2 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#5C6354] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
