import React from 'react';
import { useLanguage } from '../LanguageContext';
import { MapPin, MessageCircle, ExternalLink, AlertCircle } from 'lucide-react';
import QRCode from 'react-qr-code';

export const Location = () => {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';

  const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=33.6350,-5.5820';
  const whatsappUrl = `https://wa.me/${t.brand.whatsappNumber}?text=${encodeURIComponent(
    `Hallo ${t.brand.name}, ik heb een vraag over mijn bestelling.`
  )}`;

  return (
    <section id="location" className="py-20 bg-[#EFE8DC] border-t border-[#DDD5C7] text-[#1F241B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FDFBF7] rounded-xl border border-[#DDD5C7] overflow-hidden flex flex-col lg:flex-row">
          {/* Left: Agourai Origin & Direct Contact */}
          <div
            className={`p-8 sm:p-12 lg:p-14 flex-1 flex flex-col justify-between ${
              isRtl ? 'lg:order-2 text-right dir-rtl' : ''
            }`}
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#5C6354] mb-3">
                {t.location.kicker}
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F241B] mb-4">
                {t.location.title}
              </h2>

              <p className="text-sm sm:text-base text-[#5C6354] leading-relaxed mb-6 max-w-2xl">
                {t.location.desc}
              </p>

              <div className="p-4 rounded-lg bg-[#F7F3EC] border border-[#DDD5C7] mb-6 flex items-start gap-3 text-xs sm:text-sm text-[#5C6354]">
                <AlertCircle size={18} className="text-[#A67B38] shrink-0 mt-0.5" />
                <span>{t.location.limitedBanner}</span>
              </div>

              <div className="space-y-1.5 mb-8">
                <h3 className="text-sm font-semibold text-[#1F241B]">
                  {t.location.regionTitle}
                </h3>
                <p className="text-sm text-[#5C6354]">{t.location.regionDesc}</p>
                <p className="text-xs text-[#5C6354] pt-1">{t.location.coords}</p>
              </div>
            </div>

            <div
              className={`flex flex-wrap items-center gap-3 ${
                isRtl ? 'flex-row-reverse justify-end' : ''
              }`}
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#2F4226] hover:bg-[#24341D] text-[#FDFBF7] px-6 py-3 rounded-lg font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle size={16} />
                <span>{t.location.scanBtn}</span>
              </a>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#F7F3EC] hover:bg-[#EFE8DC] text-[#1F241B] px-5 py-3 rounded-lg font-semibold text-sm border border-[#DDD5C7] transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin size={16} className="text-[#2F4226]" />
                <span>{t.location.openMaps}</span>
                <ExternalLink size={14} className="text-[#5C6354]" />
              </a>
            </div>
          </div>

          {/* Right: WhatsApp QR Code */}
          <div
            className={`bg-[#F7F3EC] p-8 sm:p-12 flex flex-col items-center justify-center lg:w-[380px] border-t lg:border-t-0 lg:border-l border-[#DDD5C7] ${
              isRtl ? 'lg:order-1 lg:border-l-0 lg:border-r' : ''
            }`}
          >
            <div className="text-center mb-5">
              <p className="text-sm font-semibold text-[#1F241B]">{t.location.scanTitle}</p>
              <p className="text-xs text-[#5C6354] mt-1">{t.location.scanSub}</p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white p-5 rounded-xl border border-[#DDD5C7] hover:border-[#2F4226] transition-colors"
              title={t.location.scanBtn}
            >
              <QRCode
                value={whatsappUrl}
                size={180}
                bgColor="#ffffff"
                fgColor="#1F241B"
                level="Q"
              />
            </a>

            <div className="mt-5 text-center space-y-1">
              <p className="text-sm font-semibold text-[#2F4226] tabular-nums">
                {t.brand.phoneDisplay}
              </p>
              <p className="text-xs text-[#5C6354]">{t.brand.domain}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
