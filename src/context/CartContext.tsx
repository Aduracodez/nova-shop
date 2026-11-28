import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, ProductColor, Voucher } from '../types';
import { storage } from '../services/storage';
import { AVAILABLE_VOUCHERS } from '../data/mockData';

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  shippingAmount: number;
  taxAmount: number;
  totalAmount: number;
  appliedVoucher: Voucher | null;
  addToCart: (product: Product, selectedColor: ProductColor, selectedSize?: string, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, newQuantity: number) => void;
  clearCart: () => void;
  applyVoucher: (code: string) => { success: boolean; message: string };
  removeVoucher: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);
const CART_STORAGE_KEY = '@nova_cart_items';
const VOUCHER_STORAGE_KEY = '@nova_applied_voucher';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedVoucher, setAppliedVoucher] = useState<Voucher | null>(null);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    const stored = await storage.get<CartItem[]>(CART_STORAGE_KEY, []);
    const voucher = await storage.get<Voucher | null>(VOUCHER_STORAGE_KEY, null);
    setItems(stored);
    setAppliedVoucher(voucher);
  };

  const persistCart = async (newItems: CartItem[]) => {
    setItems(newItems);
    await storage.set(CART_STORAGE_KEY, newItems);
  };

  const addToCart = (
    product: Product,
    selectedColor: ProductColor,
    selectedSize?: string,
    quantity: number = 1
  ) => {
    const cartItemId = `${product.id}-${selectedColor.name}-${selectedSize || 'default'}`;

    const existingIndex = items.findIndex((i) => i.id === cartItemId);
    let updated: CartItem[];

    if (existingIndex > -1) {
      updated = [...items];
      updated[existingIndex].quantity += quantity;
    } else {
      const newItem: CartItem = {
        id: cartItemId,
        product,
        selectedColor,
        selectedSize,
        quantity,
      };
      updated = [newItem, ...items];
    }

    persistCart(updated);
  };

  const removeFromCart = (cartItemId: string) => {
    const updated = items.filter((item) => item.id !== cartItemId);
    persistCart(updated);
  };

  const updateQuantity = (cartItemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    const updated = items.map((item) =>
      item.id === cartItemId ? { ...item, quantity: newQuantity } : item
    );
    persistCart(updated);
  };

  const clearCart = () => {
    persistCart([]);
    removeVoucher();
  };

  const applyVoucher = (code: string) => {
    const formatted = code.trim().toUpperCase();
    const found = AVAILABLE_VOUCHERS.find((v) => v.code === formatted);

    if (!found) {
      return { success: false, message: 'Invalid promo code. Try NOVA20 or WELCOME10' };
    }

    if (found.minOrderValue && subtotal < found.minOrderValue) {
      return {
        success: false,
        message: `Requires minimum order of $${found.minOrderValue.toFixed(2)}`,
      };
    }

    setAppliedVoucher(found);
    storage.set(VOUCHER_STORAGE_KEY, found);
    return { success: true, message: `Code ${found.code} applied (${found.discountPercent}% OFF)!` };
  };

  const removeVoucher = () => {
    setAppliedVoucher(null);
    storage.remove(VOUCHER_STORAGE_KEY);
  };

  // Calculations
  const itemCount = items.reduce((acc, curr) => acc + curr.quantity, 0);

  const subtotal = items.reduce(
    (acc, curr) => acc + curr.product.price * curr.quantity,
    0
  );

  const discountAmount = appliedVoucher
    ? (subtotal * appliedVoucher.discountPercent) / 100
    : 0;

  // Free shipping over $100, otherwise $9.99 flat shipping
  const shippingAmount = subtotal > 100 || items.length === 0 ? 0 : 9.99;

  // 8% tax rate applied to subtotal after discount
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = items.length === 0 ? 0 : taxableAmount * 0.08;

  const totalAmount = Math.max(0, taxableAmount + shippingAmount + taxAmount);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        discountAmount,
        shippingAmount,
        taxAmount,
        totalAmount,
        appliedVoucher,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyVoucher,
        removeVoucher,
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
