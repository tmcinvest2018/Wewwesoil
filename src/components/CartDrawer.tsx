import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { useCart } from '../CartContext';
import { X, Trash2, Plus, Minus, Send, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CartDrawer = () => {
  const { t, language } = useLanguage();
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalAmount,
    totalItemsCount,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [customerNote, setCustomerNote] = useState('');

  const isRtl = language === 'ar';

  const generateWhatsAppUrl = () => {
    const phoneNumber = t.brand.whatsappNumber;
    let message = `*${t.brand.name} (${t.brand.domain}) — Bestelling*\n\n`;

    cart.forEach((item, index) => {
      const addonsText = item.addons.length > 0 ? ` (+ ${item.addons.join(', ')})` : '';
      const lineTotal = (item.totalItemPrice * item.quantity).toFixed(2);
      message += `${index + 1}. *${item.name}* x${item.quantity}${addonsText} — ${t.menu.currency}${lineTotal}\n`;
    });

    message += `\n*${t.cart.total}:* ${t.menu.currency}${totalAmount.toFixed(2)}\n`;

    if (customerName.trim()) {
      message += `*Naam:* ${customerName.trim()}\n`;
    }
    if (customerNote.trim()) {
      message += `*Opmerking / Adres:* ${customerNote.trim()}\n`;
    }

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
          />

          <div className={`fixed inset-y-0 max-w-full flex ${isRtl ? 'left-0' : 'right-0'}`}>
            <motion.div
              initial={{ x: isRtl ? -420 : 420 }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? -420 : 420 }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className={`w-screen max-w-md bg-[#FDFBF7] border-[#DDD5C7] text-[#1F241B] flex flex-col shadow-2xl ${
                isRtl ? 'border-r dir-rtl text-right' : 'border-l'
              }`}
            >
              {/* Drawer Header */}
              <div className="p-6 bg-[#2F4226] text-[#FDFBF7] flex items-center justify-between">
                <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <ShoppingBag size={20} />
                  <div>
                    <h3 className="font-serif text-xl font-semibold leading-none">
                      {t.cart.title}
                    </h3>
                    <span className="text-xs text-[#FDFBF7]/80 tabular-nums">
                      {totalItemsCount}{' '}
                      {totalItemsCount === 1 ? t.cart.itemLabel : t.cart.itemsLabel}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/15 transition-colors text-[#FDFBF7]"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16 px-4">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-[#EFE8DC] flex items-center justify-center border border-[#DDD5C7]">
                      <ShoppingBag size={26} className="text-[#2F4226]" />
                    </div>
                    <h4 className="font-serif text-xl font-semibold text-[#1F241B] mb-2">
                      {t.cart.empty}
                    </h4>
                    <p className="text-sm text-[#5C6354] max-w-xs mx-auto leading-relaxed">
                      {t.cart.emptySub}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between items-center pb-3 border-b border-[#DDD5C7]">
                      <span className="text-xs uppercase tracking-wider text-[#5C6354] font-semibold">
                        {t.brand.name}
                      </span>
                      <button
                        type="button"
                        onClick={clearCart}
                        className="text-xs text-[#5C6354] hover:text-[#1F241B] flex items-center gap-1 transition-colors"
                      >
                        <Trash2 size={13} />
                        <span>{t.cart.clearCart}</span>
                      </button>
                    </div>

                    <div className="space-y-3">
                      {cart.map((item) => (
                        <div
                          key={item.cartItemId}
                          className="p-4 rounded-xl bg-[#F7F3EC] border border-[#DDD5C7] space-y-3"
                        >
                          <div className="flex justify-between items-start gap-3">
                            <div>
                              <h5 className="font-semibold text-[#1F241B] text-sm leading-snug">
                                {item.name}
                              </h5>
                              <p className="text-xs text-[#5C6354] tabular-nums mt-0.5">
                                {t.menu.currency}
                                {item.totalItemPrice.toFixed(2)}
                              </p>
                            </div>
                            <span className="font-semibold text-sm text-[#2F4226] tabular-nums whitespace-nowrap">
                              {t.menu.currency}
                              {(item.totalItemPrice * item.quantity).toFixed(2)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-[#DDD5C7]">
                            <div className="flex items-center gap-1 bg-[#FDFBF7] rounded-lg p-1 border border-[#DDD5C7]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartItemId, -1)}
                                className="p-1.5 hover:bg-[#EFE8DC] rounded text-[#1F241B] transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <Minus size={13} />
                              </button>
                              <span className="px-2.5 text-sm font-semibold text-[#1F241B] tabular-nums min-w-[24px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartItemId, 1)}
                                className="p-1.5 hover:bg-[#EFE8DC] rounded text-[#1F241B] transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus size={13} />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item.cartItemId)}
                              className="text-[#5C6354] hover:text-red-700 p-1.5 rounded-lg hover:bg-[#EFE8DC] transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Optional Customer Details for WhatsApp Message */}
                    <div className="pt-2 space-y-2.5">
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder={t.cart.customerNamePlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F3EC] border border-[#DDD5C7] text-sm text-[#1F241B] placeholder:text-[#5C6354]/70 focus:outline-none focus:border-[#2F4226]"
                      />
                      <input
                        type="text"
                        value={customerNote}
                        onChange={(e) => setCustomerNote(e.target.value)}
                        placeholder={t.cart.customerNotePlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F3EC] border border-[#DDD5C7] text-sm text-[#1F241B] placeholder:text-[#5C6354]/70 focus:outline-none focus:border-[#2F4226]"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className="p-6 bg-[#F7F3EC] border-t border-[#DDD5C7] space-y-4">
                  <p className="text-xs text-[#5C6354] leading-relaxed">
                    {t.cart.pickupNotice}
                  </p>

                  <div className="flex justify-between items-baseline">
                    <span className="text-sm font-medium text-[#5C6354]">{t.cart.total}</span>
                    <span className="font-serif text-3xl font-semibold text-[#2F4226] tabular-nums">
                      {t.menu.currency}
                      {totalAmount.toFixed(2)}
                    </span>
                  </div>

                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-5 rounded-lg font-semibold text-[#FDFBF7] text-sm bg-[#2F4226] hover:bg-[#24341D] flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send size={16} />
                    <span>{t.cart.checkoutBtn}</span>
                  </a>

                  <p className="text-[11px] text-center text-[#5C6354]">
                    {t.cart.whatsappHint}
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
