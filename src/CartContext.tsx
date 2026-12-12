import React, { createContext, useContext, useState } from 'react';

export type ProductCategory = 'olive-oil' | 'olives' | 'almonds' | 'amlou';

export interface CartItem {
  cartItemId: string;
  id: string;
  name: string;
  category: ProductCategory;
  basePrice: number;
  addons: string[];
  totalItemPrice: number;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (
    item: { id: string; name: string; category: ProductCategory; basePrice: number },
    addons?: string[]
  ) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  totalAmount: number;
  totalItemsCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (
    item: { id: string; name: string; category: ProductCategory; basePrice: number },
    addons: string[] = []
  ) => {
    const itemPrice = Math.round(item.basePrice * 100) / 100;
    const sortedAddonsKey = [...addons].sort().join('|');
    const existingIndex = cart.findIndex(
      (c) => c.id === item.id && [...c.addons].sort().join('|') === sortedAddonsKey
    );

    if (existingIndex > -1) {
      setCart((prev) =>
        prev.map((c, i) =>
          i === existingIndex
            ? { ...c, quantity: c.quantity + 1, totalItemPrice: itemPrice }
            : c
        )
      );
    } else {
      const newCartItem: CartItem = {
        cartItemId: `${item.id}-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
        id: item.id,
        name: item.name,
        category: item.category,
        basePrice: item.basePrice,
        addons,
        totalItemPrice: itemPrice,
        quantity: 1,
      };
      setCart((prev) => [...prev, newCartItem]);
    }
    setIsCartOpen(true);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartItemId === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalAmount =
    Math.round(
      cart.reduce((sum, item) => sum + item.totalItemPrice * item.quantity, 0) * 100
    ) / 100;
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        totalAmount,
        totalItemsCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
