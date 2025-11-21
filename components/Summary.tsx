"use client";

import { useCartStore } from "@/store/cart-store";

export const Summary = () => {
  const total = useCartStore((state) => state.totalPrice());

  return (
    <div className="max-w-xl mx-auto mt-20 text-center p-6 border rounded shadow">
      <h1 className="text-3xl font-bold mb-4">Thank you for your order! 🎉</h1>

      <p className="text-lg text-gray-700 mb-3">
        Your order has been placed successfully.
      </p>

      <h2 className="text-2xl font-semibold mt-4">
        Your Total Bill: <span className="text-green-600">₹{total}</span>
      </h2>

      <p className="mt-6 text-gray-500">
        We&apos;ll send you a confirmation email shortly.
      </p>
    </div>
  );
};
