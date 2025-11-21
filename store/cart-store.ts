"use client";

import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import type { Product } from "./product-store";

export interface CartItem extends Product {
  qty: number;
}

interface CartStore {
  cart: CartItem[];

  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;

  increaseQty: (id: number) => void;
  decreaseQty: (id: number) => void;

  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  immer((set, get) => ({
    cart: [],

    addToCart: (product) => {
      const cart = get().cart;
      const exist = cart.find((item) => item.id === product.id);

      if (exist) {
        // qty update
        set({
          cart: cart.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          ),
        });
      } else {
        // new add
        set({ cart: [...cart, { ...product, qty: 1 }] });
      }
    },

    removeFromCart: (id) =>
      set({
        cart: get().cart.filter((item) => item.id !== id),
      }),

    increaseQty: (id) =>
      set({
        cart: get().cart.map((item) =>
          item.id === id ? { ...item, qty: item.qty + 1 } : item
        ),
      }),

    decreaseQty: (id) =>
      set({
        cart: get()
          .cart.map((item) =>
            item.id === id ? { ...item, qty: item.qty - 1 } : item
          )
          .filter((item) => item.qty > 0),
      }),

    totalItems: () => {
      return get().cart.reduce((acc, item) => acc + item.qty, 0);
    },

    totalPrice: () => {
      return get().cart.reduce((acc, item) => acc + item.qty * item.price, 0);
    },
  }))
);
