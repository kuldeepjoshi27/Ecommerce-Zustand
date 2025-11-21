"use client";

import Image from "next/image";
import { Product } from "@/store/product-store";
import { useCartStore } from "@/store/cart-store";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="border p-4 rounded shadow">
      <div className="w-full h-48 overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          width={200}
          height={200}
          className="w-full h-full object-cover"
        />
      </div>

      <h3 className="font-semibold mt-3">{product.title}</h3>
      <p className="text-gray-600">₹{product.price}</p>

      <button
        onClick={() => addToCart(product)}
        className="bg-black text-white px-4 py-2 mt-3 rounded w-full cursor-pointer"
      >
        Add to Cart
      </button>
    </div>
  );
}
