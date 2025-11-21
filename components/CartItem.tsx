"use client";

import { useCartStore } from "@/store/cart-store";
import Image from "next/image";
import Link from "next/link";

export default function CartItems() {
  const { cart, removeFromCart, increaseQty, decreaseQty, totalPrice } =
    useCartStore();

  if (cart.length === 0) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-semibold mb-3">Your cart is empty 🛒</h2>
        <Link href="/" className="text-blue-600 underline text-lg">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6">Your Cart</h2>

      <div className="space-y-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex gap-5 border p-4 rounded-md shadow-sm"
          >
            <Image
              src={item.image}
              alt={item.title}
              width={120}
              height={120}
              className="object-cover rounded"
            />

            <div className="flex-1">
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-gray-600">₹{item.price}</p>

              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="w-8 h-8 bg-gray-200 flex items-center justify-center rounded text-xl cursor-pointer"
                >
                  -
                </button>

                <span className="text-lg font-semibold">{item.qty}</span>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="w-8 h-8 bg-gray-200 flex items-center justify-center rounded text-xl cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="mt-3 text-red-600 underline cursor-pointer"
              >
                Remove
              </button>
            </div>

            <div className="font-semibold text-lg">
              ₹{item.price * item.qty}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-6 mt-6 px-5 flex items-center justify-between">
        <h3 className="text-2xl font-bold">Total: ₹{totalPrice()}</h3>

        <Link
          href="/summary"
          className="bg-black text-white px-6 py-3 rounded cursor-pointer hover:bg-gray-800 transition"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}
