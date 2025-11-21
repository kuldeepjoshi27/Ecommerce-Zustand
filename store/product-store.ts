/* eslint-disable @typescript-eslint/no-explicit-any */

import { getProducts } from "@/lib/api";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface ProductStore {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

export const useProductStore = create<ProductStore>()(
  immer((set) => ({
    products: [],
    loading: false,
    error: null,

    fetchProducts: async () => {
      try {
        set({ loading: true, error: null });

        const data = (await getProducts()) as Product[];

        set({ products: data, loading: false });
      } catch (err: any) {
        set({ error: err.message, loading: false });
      }
    },
  }))
);
