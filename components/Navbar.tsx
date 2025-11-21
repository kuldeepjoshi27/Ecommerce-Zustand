"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-black text-white px-6 py-4 flex items-center justify-between">
      <Link href="/">
        <h1 className="text-xl font-bold cursor-pointer">MyStore</h1>
      </Link>

      <Link href="/cart">
        <button className="bg-white text-black px-4 py-2 rounded">Cart</button>
      </Link>
    </nav>
  );
}
