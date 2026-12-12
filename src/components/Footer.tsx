import React from 'react';
import { useLanguage } from '../LanguageContext';
import { MessageCircle } from 'lucide-react';

export const Footer = () => {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';

  const whatsappUrl = `https://wa.me/${t.brand.whatsappNumber}`;

  return (
    <footer className="bg-[#1F241B] text-[#EFE8DC] pt-16 pb-10 border-t border-[#2F4226]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-10 ${
            isRtl ? 'text-right dir-rtl' : 'text-left'
          }`}
        >
          {/* Column 1: Brand & Harvest */}
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#FDFBF7] mb-2">
              {t.brand.name}
            </h3>
            <p className="text-xs text-[#A67B38] font-medium mb-3">{t.brand.tagline}</p>
            <p className="text-sm text-[#EFE8DC]/80 leading-relaxed max-w-sm">
              {t.footer.harvestText}
            </p>
          </div>

          {/* Column 2: Contact & WhatsApp */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A67B38] mb-3">
              {t.footer.contactLabel}
            </h4>
            <p className="text-sm text-[#EFE8DC]/80 leading-relaxed mb-4">
              {t.footer.contactText}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2F4226] hover:bg-[#3A512F] text-[#FDFBF7] text-xs font-semibold transition-colors"
            >
              <MessageCircle size={15} />
              <span>WhatsApp: {t.brand.phoneDisplay}</span>
            </a>
          </div>

          {/* Column 3: Quality Promise */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A67B38] mb-3">
              {t.footer.guaranteeLabel}
            </h4>
            <p className="text-sm text-[#EFE8DC]/80 leading-relaxed">
              {t.footer.guaranteeText}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#EFE8DC]/60 gap-3">
          <p>
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <p>{t.brand.origin}</p>
        </div>
      </div>
    </footer>
  );
};
