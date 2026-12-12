import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { useCart } from '../CartContext';
import { Language } from '../translations';
import { Menu as MenuIcon, X, Globe, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const languages: { code: Language; label: string; short: string }[] = [
  { code: 'nl', label: 'Nederlands', short: 'NL' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'ar', label: 'العربية', short: 'AR' },
  { code: 'tzm', label: 'ⵜⴰⵎⴰⵣⵉⵖⵜ', short: 'TZM' },
];

export const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const { totalItemsCount, setIsCartOpen } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const isRtl = language === 'ar';

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#F7F3EC]/92 backdrop-blur-md border-b border-[#DDD5C7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between gap-8 h-16 md:h-20 ${isRtl ? 'flex-row-reverse' : ''}`}>
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#"
            className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#1F241B] whitespace-nowrap shrink-0 hover:text-[#2F4226] transition-colors"
          >
            WEWWES Olive Oil
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className={`hidden md:flex items-center gap-8 text-sm font-medium text-[#5C6354] ${isRtl ? 'flex-row-reverse' : ''}`}>
            <a
              href="#menu"
              className="hover:text-[#1F241B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.menu}
            </a>
            <a
              href="#about"
              className="hover:text-[#1F241B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.about}
            </a>
            <a
              href="#location"
              className="hover:text-[#1F241B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.location}
            </a>
          </nav>

          {/* Zone 3: Primary Action & Language Switcher */}
          <div className={`hidden md:flex items-center gap-3 shrink-0 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1.5 text-xs font-medium text-[#5C6354] hover:text-[#1F241B] px-2.5 py-2 rounded-lg border border-[#DDD5C7] bg-[#FDFBF7] transition-colors whitespace-nowrap shrink-0"
                aria-label="Select language"
              >
                <Globe size={14} className="text-[#2F4226]" />
                <span className="uppercase">{language}</span>
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute top-full mt-2 w-40 bg-[#FDFBF7] rounded-xl shadow-lg py-1.5 border border-[#DDD5C7] z-50 ${
                      isRtl ? 'left-0' : 'right-0'
                    }`}
                  >
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => {
                          setLanguage(l.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-3.5 py-2 text-sm flex items-center justify-between transition-colors ${
                          isRtl ? 'flex-row-reverse text-right' : 'text-left'
                        } ${
                          language === l.code
                            ? 'bg-[#EFE8DC] text-[#2F4226] font-semibold'
                            : 'text-[#1F241B] hover:bg-[#F7F3EC]'
                        }`}
                      >
                        <span>{l.label}</span>
                        <span className="text-xs text-[#5C6354]">{l.short}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 bg-[#2F4226] hover:bg-[#24341D] text-[#FDFBF7] px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag size={16} />
              <span>{t.nav.cart}</span>
              {totalItemsCount > 0 && (
                <span className="tabular-nums bg-[#FDFBF7] text-[#2F4226] text-xs font-bold px-1.5 py-0.5 rounded min-w-[20px] text-center">
                  {totalItemsCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#2F4226] text-[#FDFBF7] text-xs font-semibold"
              aria-label={t.nav.cart}
            >
              <ShoppingBag size={16} />
              <span className="tabular-nums">{totalItemsCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg border border-[#DDD5C7] bg-[#FDFBF7] text-[#1F241B]"
              aria-label="Toggle navigation"
            >
              {isOpen ? <X size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="md:hidden bg-[#FDFBF7] border-t border-[#DDD5C7] overflow-hidden"
          >
            <div className={`px-4 pt-3 pb-6 space-y-3 ${isRtl ? 'text-right dir-rtl' : ''}`}>
              <a
                onClick={() => setIsOpen(false)}
                href="#menu"
                className="block py-2 text-sm font-medium text-[#1F241B] border-b border-[#EFE8DC]"
              >
                {t.nav.menu}
              </a>
              <a
                onClick={() => setIsOpen(false)}
                href="#about"
                className="block py-2 text-sm font-medium text-[#1F241B] border-b border-[#EFE8DC]"
              >
                {t.nav.about}
              </a>
              <a
                onClick={() => setIsOpen(false)}
                href="#location"
                className="block py-2 text-sm font-medium text-[#1F241B] border-b border-[#EFE8DC]"
              >
                {t.nav.location}
              </a>

              <div className="pt-2">
                <div className="grid grid-cols-3 gap-2">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        setLanguage(l.code);
                        setIsOpen(false);
                      }}
                      className={`px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                        language === l.code
                          ? 'border-[#2F4226] bg-[#2F4226] text-[#FDFBF7]'
                          : 'border-[#DDD5C7] bg-[#F7F3EC] text-[#1F241B]'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
