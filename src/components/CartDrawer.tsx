import React, { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '../LanguageContext';
import { useCart, CartItem } from '../CartContext';
import {
  X,
  Trash2,
  Plus,
  Minus,
  Send,
  ShoppingBag,
  CreditCard,
  Banknote,
  Truck,
  Store,
  CheckCircle2,
  ExternalLink,
  ArrowLeft,
  Clock,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type FulfillmentType = 'delivery' | 'pickup';
type PaymentMethod = 'bunq' | 'cash';
type OrderStatus = 'awaiting_payment' | 'paid' | 'cash_sent';

interface SubmittedOrder {
  orderId: string;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  paymentOpenedAt: number;
  fulfillmentType: FulfillmentType;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  customerNote: string;
  items: CartItem[];
  bunqUrl: string;
  whatsappUrl: string;
}

const formatEurComma = (amount: number) => `€${amount.toFixed(2).replace('.', ',')}`;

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

  const [fulfillmentType, setFulfillmentType] = useState<FulfillmentType>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [customerNote, setCustomerNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bunq');
  const [errors, setErrors] = useState<{ name?: string; address?: string }>({});
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);

  const isRtl = language === 'ar';

  const generateOrderId = () => {
    const year = new Date().getFullYear();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    return `WW-${year}-${randomCode}`;
  };

  const buildOrderUrls = (
    orderId: string,
    selectedPayment: PaymentMethod,
    selectedFulfillment: FulfillmentType,
    name: string,
    phone: string,
    address: string,
    note: string,
    isConfirmedPaid: boolean
  ) => {
    const amountDot = totalAmount.toFixed(2);
    const bunqDescription = `Bestelling ${orderId} - WEWWES Olive Oil`;
    const bunqUrl = `https://bunq.me/OTahtah/${amountDot}/${encodeURIComponent(bunqDescription)}`;

    const phoneLine = phone.trim() ? ` (${phone.trim()})` : '';
    const fulfillmentLine =
      selectedFulfillment === 'delivery'
        ? `Bezorgen — ${address.trim()}`
        : 'Afhalen';

    const productsList = cart
      .map((item, idx) => {
        const unitPrice = formatEurComma(item.totalItemPrice);
        const lineSubtotal = formatEurComma(item.totalItemPrice * item.quantity);
        return `${idx + 1}. ${item.quantity}x ${item.name} (${unitPrice} p/st) = ${lineSubtotal}`;
      })
      .join('\n');

    const paymentStatusLine =
      selectedPayment === 'bunq'
        ? isConfirmedPaid
          ? `Betaald via bunq.me (Bevestigd door klant — controleer bunq app)\nBetaallink: ${bunqUrl}`
          : `Online betalen via bunq.me (Betaling gestart - controleer bunq app)\nBetaallink: ${bunqUrl}`
        : `Contant bij bezorging/afhalen (Nog te betalen bij ontvangst)`;

    let message = `*Nieuwe Bestelling - WEWWES Olive Oil* 🫒\n\n`;
    message += `*Bestelnummer:* ${orderId}\n`;
    message += `*Klant:* ${name.trim()}${phoneLine}\n`;
    message += `*Type:* ${fulfillmentLine}\n\n`;
    message += `*Bestelde producten:*\n${productsList}\n\n`;
    message += `*Totaalbedrag:* ${formatEurComma(totalAmount)}\n`;
    message += `*Betaalmethode & Status:*\n${paymentStatusLine}\n`;

    if (note.trim()) {
      message += `\n*Opmerking:* ${note.trim()}\n`;
    }

    const whatsappUrl = `https://wa.me/${t.brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
    return { bunqUrl, whatsappUrl };
  };

  const hasCompletedRef = React.useRef<string | null>(null);

  const completePaidOrder = useCallback((order: SubmittedOrder, fromAutoReturn = false) => {
    if (fromAutoReturn && hasCompletedRef.current === order.orderId) return;
    hasCompletedRef.current = order.orderId;

    const updatedWhatsappUrl = order.whatsappUrl.replace(
      encodeURIComponent('Online betalen via bunq.me (Betaling gestart - controleer bunq app)'),
      encodeURIComponent('Betaald via bunq.me (Bevestigd door klant - controleer bunq app)')
    );
    setSubmittedOrder((prev) =>
      prev && prev.orderId === order.orderId
        ? { ...prev, status: 'paid', whatsappUrl: updatedWhatsappUrl }
        : prev
    );
    try {
      window.open(updatedWhatsappUrl, '_blank', 'noopener,noreferrer');
    } catch {
      // Fallback button is visible on the Paid & Ordered screen
    }
  }, []);

  // Detect when customer returns from the bunq.me payment tab after paying
  useEffect(() => {
    if (!submittedOrder || submittedOrder.status !== 'awaiting_payment') return;

    const handleReturnFromPayment = () => {
      if (document.visibilityState && document.visibilityState !== 'visible') return;
      const elapsedMs = Date.now() - submittedOrder.paymentOpenedAt;
      if (elapsedMs >= 4500) {
        completePaidOrder(submittedOrder, true);
      }
    };

    window.addEventListener('focus', handleReturnFromPayment);
    document.addEventListener('visibilitychange', handleReturnFromPayment);

    return () => {
      window.removeEventListener('focus', handleReturnFromPayment);
      document.removeEventListener('visibilitychange', handleReturnFromPayment);
    };
  }, [submittedOrder, completePaidOrder]);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const nextErrors: { name?: string; address?: string } = {};
    if (!customerName.trim()) {
      nextErrors.name = t.cart.errorNameRequired;
    }
    if (fulfillmentType === 'delivery' && !deliveryAddress.trim()) {
      nextErrors.address = t.cart.errorAddressRequired;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const orderId = generateOrderId();
    const { bunqUrl, whatsappUrl } = buildOrderUrls(
      orderId,
      paymentMethod,
      fulfillmentType,
      customerName,
      customerPhone,
      deliveryAddress,
      customerNote,
      false
    );

    const orderSnapshot: SubmittedOrder = {
      orderId,
      totalAmount,
      paymentMethod,
      status: paymentMethod === 'bunq' ? 'awaiting_payment' : 'cash_sent',
      paymentOpenedAt: Date.now(),
      fulfillmentType,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      deliveryAddress: deliveryAddress.trim(),
      customerNote: customerNote.trim(),
      items: [...cart],
      bunqUrl,
      whatsappUrl,
    };

    setSubmittedOrder(orderSnapshot);

    if (paymentMethod === 'bunq') {
      try {
        window.open(bunqUrl, '_blank', 'noopener,noreferrer');
      } catch {
        // Fallback reopen button is shown in awaiting_payment state
      }
    } else {
      try {
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      } catch {
        // Fallback button is shown in cash_sent state
      }
    }
  };

  const handleStartNewOrder = () => {
    clearCart();
    setSubmittedOrder(null);
    setCustomerName('');
    setCustomerPhone('');
    setDeliveryAddress('');
    setCustomerNote('');
    setErrors({});
    setIsCartOpen(false);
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
              <div className="p-5 sm:p-6 bg-[#2F4226] text-[#FDFBF7] flex items-center justify-between shrink-0">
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

              {/* Drawer Content */}
              {submittedOrder ? (
                <div className="flex-1 overflow-y-auto p-6 space-y-5">
                  {/* Status Banner */}
                  <div className="p-5 rounded-xl bg-[#F7F3EC] border border-[#DDD5C7] space-y-3">
                    <div
                      className={`flex items-center gap-2.5 text-[#2F4226] ${
                        isRtl ? 'flex-row-reverse' : ''
                      }`}
                    >
                      {submittedOrder.status === 'awaiting_payment' ? (
                        <Clock size={22} className="shrink-0 text-[#A67B38]" />
                      ) : (
                        <CheckCircle2 size={22} className="shrink-0 text-[#2F4226]" />
                      )}
                      <h4 className="font-serif text-xl font-semibold text-[#1F241B]">
                        {submittedOrder.status === 'awaiting_payment'
                          ? t.cart.awaitingPaymentTitle
                          : submittedOrder.status === 'paid'
                            ? t.cart.paidAndOrderedTitle
                            : t.cart.confirmCashTitle}
                      </h4>
                    </div>

                    <p className="text-xs sm:text-sm text-[#5C6354] leading-relaxed">
                      {submittedOrder.status === 'awaiting_payment'
                        ? t.cart.awaitingPaymentSub
                        : submittedOrder.status === 'paid'
                          ? t.cart.paidAndOrderedSub
                          : t.cart.confirmCashSub}
                    </p>

                    <div className="pt-3 border-t border-[#DDD5C7] flex items-center justify-between text-sm">
                      <span className="text-[#5C6354]">{t.cart.orderIdLabel}</span>
                      <span className="font-semibold text-[#1F241B] tabular-nums">
                        {submittedOrder.orderId}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#5C6354]">{t.cart.total}</span>
                      <span className="font-serif text-xl font-semibold text-[#2F4226] tabular-nums">
                        {formatEurComma(submittedOrder.totalAmount)}
                      </span>
                    </div>
                  </div>

                  {/* Order Summary Mini-List */}
                  <div className="p-4 rounded-xl bg-[#FDFBF7] border border-[#DDD5C7] space-y-2 text-xs text-[#5C6354]">
                    <div className="font-semibold text-[#1F241B] text-sm">
                      {submittedOrder.customerName}
                      {submittedOrder.customerPhone ? ` · ${submittedOrder.customerPhone}` : ''}
                    </div>
                    <div>
                      {submittedOrder.fulfillmentType === 'delivery'
                        ? `${t.cart.deliveryOption}: ${submittedOrder.deliveryAddress}`
                        : t.cart.pickupOption}
                    </div>
                    <div className="pt-2 border-t border-[#EFE8DC] space-y-1">
                      {submittedOrder.items.map((item) => (
                        <div key={item.cartItemId} className="flex justify-between gap-2">
                          <span>
                            {item.quantity}x {item.name}
                          </span>
                          <span className="tabular-nums font-medium text-[#1F241B] shrink-0">
                            {formatEurComma(item.totalItemPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* State-Specific Primary Actions */}
                  {submittedOrder.status === 'awaiting_payment' && (
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => completePaidOrder(submittedOrder)}
                        className="w-full py-3.5 px-5 rounded-lg font-semibold text-[#FDFBF7] text-sm bg-[#2F4226] hover:bg-[#24341D] flex items-center justify-center gap-2 transition-colors"
                      >
                        <CheckCircle2 size={16} />
                        <span>{t.cart.confirmPaidBtn}</span>
                      </button>

                      <a
                        href={submittedOrder.bunqUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 px-5 rounded-lg font-medium text-[#1F241B] text-xs bg-[#EFE8DC] hover:bg-[#E5DCCB] border border-[#DDD5C7] flex items-center justify-center gap-2 transition-colors"
                      >
                        <CreditCard size={14} className="text-[#2F4226]" />
                        <span>{t.cart.reopenPayLinkBtn}</span>
                        <ExternalLink size={13} className="opacity-70" />
                      </a>
                    </div>
                  )}

                  {submittedOrder.status === 'paid' && (
                    <div className="space-y-3">
                      <a
                        href={submittedOrder.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 px-5 rounded-lg font-semibold text-[#FDFBF7] text-sm bg-[#2F4226] hover:bg-[#24341D] flex items-center justify-center gap-2 transition-colors"
                      >
                        <Send size={16} />
                        <span>{t.cart.sendWhatsAppBtn}</span>
                      </a>
                    </div>
                  )}

                  {submittedOrder.status === 'cash_sent' && (
                    <div className="space-y-3">
                      <a
                        href={submittedOrder.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 px-5 rounded-lg font-semibold text-[#FDFBF7] text-sm bg-[#2F4226] hover:bg-[#24341D] flex items-center justify-center gap-2 transition-colors"
                      >
                        <Send size={16} />
                        <span>{t.cart.openWhatsAppAgainBtn}</span>
                      </a>
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-between gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => setSubmittedOrder(null)}
                      className="inline-flex items-center gap-1.5 text-[#5C6354] hover:text-[#1F241B] transition-colors"
                    >
                      <ArrowLeft size={13} />
                      <span>{t.cart.editOrderBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleStartNewOrder}
                      className="text-[#2F4226] font-semibold hover:underline underline-offset-4"
                    >
                      {t.cart.newOrderBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Scrollable Cart Items + Checkout Form */}
                  <form
                    id="wewwes-checkout-form"
                    onSubmit={handlePlaceOrder}
                    className="flex-1 overflow-y-auto p-6 space-y-5"
                    noValidate
                  >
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
                        {/* Items Header */}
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

                        {/* Cart Items */}
                        <div className="space-y-3">
                          {cart.map((item) => (
                            <div
                              key={item.cartItemId}
                              className="p-3.5 rounded-xl bg-[#F7F3EC] border border-[#DDD5C7] space-y-2.5"
                            >
                              <div className="flex justify-between items-start gap-3">
                                <div>
                                  <h5 className="font-semibold text-[#1F241B] text-sm leading-snug">
                                    {item.name}
                                  </h5>
                                  <p className="text-xs text-[#5C6354] tabular-nums mt-0.5">
                                    {formatEurComma(item.totalItemPrice)}
                                  </p>
                                </div>
                                <span className="font-semibold text-sm text-[#2F4226] tabular-nums whitespace-nowrap">
                                  {formatEurComma(item.totalItemPrice * item.quantity)}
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

                        {/* Fulfillment Type: Delivery vs Pickup */}
                        <div className="pt-2 space-y-2">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C6354]">
                            {t.cart.fulfillmentLabel}
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setFulfillmentType('delivery');
                                setErrors((prev) => ({ ...prev, address: undefined }));
                              }}
                              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-sm font-medium transition-colors ${
                                fulfillmentType === 'delivery'
                                  ? 'border-[#2F4226] bg-[#2F4226] text-[#FDFBF7]'
                                  : 'border-[#DDD5C7] bg-[#F7F3EC] text-[#1F241B] hover:bg-[#EFE8DC]'
                              }`}
                            >
                              <Truck size={15} />
                              <span>{t.cart.deliveryOption}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setFulfillmentType('pickup');
                                setErrors((prev) => ({ ...prev, address: undefined }));
                              }}
                              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-sm font-medium transition-colors ${
                                fulfillmentType === 'pickup'
                                  ? 'border-[#2F4226] bg-[#2F4226] text-[#FDFBF7]'
                                  : 'border-[#DDD5C7] bg-[#F7F3EC] text-[#1F241B] hover:bg-[#EFE8DC]'
                              }`}
                            >
                              <Store size={15} />
                              <span>{t.cart.pickupOption}</span>
                            </button>
                          </div>
                        </div>

                        {/* Customer Details */}
                        <div className="space-y-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#1F241B] mb-1">
                              {t.cart.nameLabel}
                            </label>
                            <input
                              type="text"
                              required
                              value={customerName}
                              onChange={(e) => {
                                setCustomerName(e.target.value);
                                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                              }}
                              placeholder={t.cart.customerNamePlaceholder}
                              className={`w-full px-3.5 py-2.5 rounded-lg bg-[#F7F3EC] border text-sm text-[#1F241B] placeholder:text-[#5C6354]/70 focus:outline-none ${
                                errors.name
                                  ? 'border-red-600 focus:border-red-600'
                                  : 'border-[#DDD5C7] focus:border-[#2F4226]'
                              }`}
                            />
                            {errors.name && (
                              <p className="text-xs text-red-700 mt-1">{errors.name}</p>
                            )}
                          </div>

                          {fulfillmentType === 'delivery' && (
                            <div>
                              <label className="block text-xs font-semibold text-[#1F241B] mb-1">
                                {t.cart.addressLabel}
                              </label>
                              <input
                                type="text"
                                required
                                value={deliveryAddress}
                                onChange={(e) => {
                                  setDeliveryAddress(e.target.value);
                                  if (errors.address)
                                    setErrors((prev) => ({ ...prev, address: undefined }));
                                }}
                                placeholder={t.cart.addressPlaceholder}
                                className={`w-full px-3.5 py-2.5 rounded-lg bg-[#F7F3EC] border text-sm text-[#1F241B] placeholder:text-[#5C6354]/70 focus:outline-none ${
                                  errors.address
                                    ? 'border-red-600 focus:border-red-600'
                                    : 'border-[#DDD5C7] focus:border-[#2F4226]'
                                }`}
                              />
                              {errors.address && (
                                <p className="text-xs text-red-700 mt-1">{errors.address}</p>
                              )}
                            </div>
                          )}

                          <div>
                            <label className="block text-xs font-semibold text-[#1F241B] mb-1">
                              {t.cart.phoneLabel}
                            </label>
                            <input
                              type="tel"
                              value={customerPhone}
                              onChange={(e) => setCustomerPhone(e.target.value)}
                              placeholder={t.cart.customerPhonePlaceholder}
                              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F3EC] border border-[#DDD5C7] text-sm text-[#1F241B] placeholder:text-[#5C6354]/70 focus:outline-none focus:border-[#2F4226]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-[#1F241B] mb-1">
                              {t.cart.noteLabel}
                            </label>
                            <input
                              type="text"
                              value={customerNote}
                              onChange={(e) => setCustomerNote(e.target.value)}
                              placeholder={t.cart.customerNotePlaceholder}
                              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F3EC] border border-[#DDD5C7] text-sm text-[#1F241B] placeholder:text-[#5C6354]/70 focus:outline-none focus:border-[#2F4226]"
                            />
                          </div>
                        </div>

                        {/* Payment Method Selection */}
                        <div className="space-y-2 pt-1">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C6354]">
                            {t.cart.paymentLabel}
                          </label>

                          <label
                            className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                              paymentMethod === 'bunq'
                                ? 'border-[#2F4226] bg-[#EFE8DC]'
                                : 'border-[#DDD5C7] bg-[#F7F3EC] hover:bg-[#EFE8DC]/60'
                            }`}
                          >
                            <input
                              type="radio"
                              name="paymentMethod"
                              value="bunq"
                              checked={paymentMethod === 'bunq'}
                              onChange={() => setPaymentMethod('bunq')}
                              className="mt-1 accent-[#2F4226]"
                            />
                            <div className="text-xs">
                              <span className="font-semibold text-[#1F241B] flex items-center gap-1.5 text-sm">
                                <CreditCard size={14} className="text-[#2F4226] shrink-0" />
                                <span>{t.cart.paymentBunqTitle}</span>
                              </span>
                              <span className="block text-[#5C6354] mt-0.5 leading-relaxed">
                                {t.cart.paymentBunqDesc}
                              </span>
                            </div>
                          </label>

                          <label
                            className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                              paymentMethod === 'cash'
                                ? 'border-[#2F4226] bg-[#EFE8DC]'
                                : 'border-[#DDD5C7] bg-[#F7F3EC] hover:bg-[#EFE8DC]/60'
                            }`}
                          >
                            <input
                              type="radio"
                              name="paymentMethod"
                              value="cash"
                              checked={paymentMethod === 'cash'}
                              onChange={() => setPaymentMethod('cash')}
                              className="mt-1 accent-[#2F4226]"
                            />
                            <div className="text-xs">
                              <span className="font-semibold text-[#1F241B] flex items-center gap-1.5 text-sm">
                                <Banknote size={14} className="text-[#2F4226] shrink-0" />
                                <span>{t.cart.paymentCashTitle}</span>
                              </span>
                              <span className="block text-[#5C6354] mt-0.5 leading-relaxed">
                                {t.cart.paymentCashDesc}
                              </span>
                            </div>
                          </label>
                        </div>
                      </>
                    )}
                  </form>

                  {/* Footer Checkout Submit */}
                  {cart.length > 0 && (
                    <div className="p-5 sm:p-6 bg-[#F7F3EC] border-t border-[#DDD5C7] space-y-3 shrink-0">
                      <div className="flex justify-between items-baseline">
                        <span className="text-sm font-medium text-[#5C6354]">{t.cart.total}</span>
                        <span className="font-serif text-3xl font-semibold text-[#2F4226] tabular-nums">
                          {formatEurComma(totalAmount)}
                        </span>
                      </div>

                      <button
                        type="submit"
                        form="wewwes-checkout-form"
                        className="w-full py-3.5 px-5 rounded-lg font-semibold text-[#FDFBF7] text-sm bg-[#2F4226] hover:bg-[#24341D] flex items-center justify-center gap-2 transition-colors"
                      >
                        {paymentMethod === 'bunq' ? <CreditCard size={16} /> : <Send size={16} />}
                        <span>
                          {paymentMethod === 'bunq'
                            ? t.cart.checkoutBtnBunq
                            : t.cart.checkoutBtnCash}
                        </span>
                      </button>

                      <p className="text-[11px] text-center text-[#5C6354]">
                        {t.cart.whatsappHint}
                      </p>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
