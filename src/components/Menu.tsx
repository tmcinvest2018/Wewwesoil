import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { useCart, ProductCategory } from '../CartContext';
import { Plus, Check, Send, Droplets } from 'lucide-react';
import oliveOilImg from '../assets/images/product_olive_oil_1797029848862.jpg';
import olivesImg from '../assets/images/product_olives_1797029848056.jpg';
import almondsImg from '../assets/images/product_almonds_1797029849872.jpg';
import amlouImg from '../assets/images/product_amlou_1797029849343.jpg';

const categoryImages: Record<ProductCategory, string> = {
  'olive-oil': oliveOilImg,
  olives: olivesImg,
  almonds: almondsImg,
  amlou: amlouImg,
};

export const Menu = () => {
  const { t, language } = useLanguage();
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const isRtl = language === 'ar';

  const filterTabs: { key: 'all' | ProductCategory; label: string }[] = [
    { key: 'all', label: t.menu.allTab },
    { key: 'olive-oil', label: t.menu.categories['olive-oil'] },
    { key: 'olives', label: t.menu.categories.olives },
    { key: 'almonds', label: t.menu.categories.almonds },
    { key: 'amlou', label: t.menu.categories.amlou },
  ];

  const visibleItems =
    activeCategory === 'all'
      ? t.menu.items
      : t.menu.items.filter((item) => item.category === activeCategory);

  const handleAdd = (item: (typeof t.menu.items)[number]) => {
    addToCart({
      id: item.id,
      name: `${item.name} — ${item.unit}`,
      category: item.category,
      basePrice: item.price,
    });
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
    }, 1500);
  };

  const getQuickWhatsAppUrl = (item: (typeof t.menu.items)[number]) => {
    const formattedPrice = item.price.toFixed(2);
    const text = `Hallo ${t.brand.name} (${t.brand.domain}),\nIk wil graag bestellen:\n• ${item.name} — ${item.unit} (${t.menu.currency}${formattedPrice})`;
    return `https://wa.me/${t.brand.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="menu" className="py-20 bg-[#FDFBF7] border-y border-[#DDD5C7] text-[#1F241B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 ${
            isRtl ? 'md:flex-row-reverse text-right dir-rtl' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-wider text-[#5C6354] mb-2">
              {t.menu.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1F241B] tracking-tight">
              {t.menu.title}
            </h2>
            <p className="text-sm sm:text-base text-[#5C6354] mt-3 leading-relaxed">
              {t.menu.subtitle}
            </p>
          </div>

          <p className="text-xs sm:text-sm font-medium text-[#A67B38] whitespace-nowrap">
            {t.menu.limitedNotice}
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className={`mb-10 flex ${isRtl ? 'justify-end' : 'justify-start'}`}>
          <div
            className={`inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFE8DC] rounded-lg border border-[#DDD5C7] ${
              isRtl ? 'flex-row-reverse' : ''
            }`}
          >
            {filterTabs.map((tab) => {
              const isActive = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveCategory(tab.key)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#2F4226] text-[#FDFBF7]'
                      : 'text-[#5C6354] hover:text-[#1F241B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleItems.map((item) => {
            const imgSrc = categoryImages[item.category];
            const isAdded = recentlyAddedId === item.id;
            const hasImgFailed = failedImages[item.id];

            return (
              <article
                key={item.id}
                className={`group rounded-xl bg-[#F7F3EC] border border-[#DDD5C7] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 ${
                  isRtl ? 'text-right dir-rtl' : ''
                }`}
              >
                <div>
                  {/* 4:3 Studio Product Photo */}
                  <div className="aspect-[4/3] w-full bg-[#EFE8DC] overflow-hidden border-b border-[#DDD5C7]">
                    {!hasImgFailed ? (
                      <img
                        src={imgSrc}
                        alt={`${item.name} — ${item.unit}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EFE8DC] to-[#DDD5C7]">
                        <Droplets size={28} className="text-[#2F4226] mb-2" />
                        <span className="font-serif text-base font-semibold text-[#1F241B]">
                          {item.name}
                        </span>
                        <span className="text-xs text-[#5C6354] mt-1">{item.unit}</span>
                      </div>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="p-5">
                    <div
                      className={`flex items-center gap-1.5 text-xs text-[#5C6354] mb-1.5 ${
                        isRtl ? 'flex-row-reverse justify-end' : ''
                      }`}
                    >
                      <span className="uppercase tracking-wide font-medium">
                        {item.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.unit}</span>
                      {item.note && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#A67B38] font-medium">{item.note}</span>
                        </>
                      )}
                    </div>

                    <div
                      className={`flex items-baseline justify-between gap-3 ${
                        isRtl ? 'flex-row-reverse' : ''
                      }`}
                    >
                      <h3 className="text-base font-semibold text-[#1F241B] leading-snug">
                        {item.name}
                      </h3>
                      <span className="text-base font-semibold text-[#2F4226] tabular-nums whitespace-nowrap shrink-0">
                        {t.menu.currency}
                        {item.price.toFixed(2)}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#5C6354] leading-relaxed mt-2">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-5 pb-5 pt-2 space-y-2">
                  <button
                    type="button"
                    onClick={() => handleAdd(item)}
                    className={`w-full py-2.5 px-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                      isAdded
                        ? 'bg-[#4A613B] text-[#FDFBF7]'
                        : 'bg-[#2F4226] hover:bg-[#24341D] text-[#FDFBF7]'
                    }`}
                  >
                    {isAdded ? <Check size={15} /> : <Plus size={15} />}
                    <span>{isAdded ? t.menu.addedFeedback : t.menu.addToCart}</span>
                  </button>

                  <a
                    href={getQuickWhatsAppUrl(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-3 rounded-lg text-xs font-medium text-[#5C6354] hover:text-[#1F241B] hover:bg-[#EFE8DC] flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <Send size={13} className="text-[#2F4226]" />
                    <span>{t.menu.quickWhatsApp}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
