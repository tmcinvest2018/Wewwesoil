/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { LanguageProvider, useLanguage } from './LanguageContext';
import { CartProvider, useCart } from './CartContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Menu } from './components/Menu';
import { About } from './components/About';
import { Location } from './components/Location';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ShoppingBag } from 'lucide-react';

const FloatingCartButton = () => {
  const { totalItemsCount, setIsCartOpen, totalAmount } = useCart();
  const { t } = useLanguage();
  if (totalItemsCount === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <button
        type="button"
        onClick={() => setIsCartOpen(true)}
        className="flex items-center gap-3 bg-[#2F4226] hover:bg-[#24341D] text-[#FDFBF7] px-4 py-3 rounded-xl shadow-lg border border-white/15 transition-transform hover:-translate-y-0.5 active:translate-y-0"
      >
        <div className="relative">
          <ShoppingBag size={18} />
          <span className="absolute -top-2 -right-2 bg-[#FDFBF7] text-[#2F4226] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums">
            {totalItemsCount}
          </span>
        </div>
        <div className="text-left">
          <span className="block text-[11px] font-medium text-[#FDFBF7]/80 leading-none">
            {t.cart.viewCart}
          </span>
          <span className="text-sm font-semibold tabular-nums leading-tight">
            {t.menu.currency}
            {totalAmount.toFixed(2)}
          </span>
        </div>
      </button>
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <div className="min-h-screen bg-[#F7F3EC] font-sans text-[#1F241B] selection:bg-[#2F4226] selection:text-[#FDFBF7]">
          <Navbar />
          <main>
            <Hero />
            <Menu />
            <About />
            <Location />
          </main>
          <Footer />
          <CartDrawer />
          <FloatingCartButton />
        </div>
      </CartProvider>
    </LanguageProvider>
  );
}
