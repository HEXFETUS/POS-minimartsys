import { create } from "zustand";
import type { Product } from "@/types/product";

export interface CartItem {
  product: Product;
  quantity: number;
  subtotal: number;
}

interface CartState {
  items: CartItem[];
  customerId: string | null;
  discount: number;
  discountType: "percentage" | "fixed";
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setCustomer: (customerId: string | null) => void;
  setDiscount: (discount: number, type: "percentage" | "fixed") => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getDiscountAmount: () => number;
  getTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  customerId: null,
  discount: 0,
  discountType: "percentage",

  addItem: (product, quantity = 1) =>
    set((state) => {
      const existing = state.items.find(
        (item) => item.product.id === product.id
      );
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.product.id === product.id
              ? {
                  ...item,
                  quantity: item.quantity + quantity,
                  subtotal: (item.quantity + quantity) * product.selling_price,
                }
              : item
          ),
        };
      }
      return {
        items: [
          ...state.items,
          {
            product,
            quantity,
            subtotal: quantity * product.selling_price,
          },
        ],
      };
    }),

  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((item) => item.product.id !== productId),
    })),

  updateQuantity: (productId, quantity) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantity,
              subtotal: quantity * item.product.selling_price,
            }
          : item
      ),
    })),

  setCustomer: (customerId) => set({ customerId }),

  setDiscount: (discount, discountType) => set({ discount, discountType }),

  clearCart: () =>
    set({
      items: [],
      customerId: null,
      discount: 0,
      discountType: "percentage",
    }),

  getSubtotal: () => {
    const { items } = get();
    return items.reduce((sum, item) => sum + item.subtotal, 0);
  },

  getDiscountAmount: () => {
    const { discount, discountType, getSubtotal } = get();
    if (discountType === "percentage") {
      return getSubtotal() * (discount / 100);
    }
    return discount;
  },

  getTotal: () => {
    const { getSubtotal, getDiscountAmount } = get();
    return getSubtotal() - getDiscountAmount();
  },
}));