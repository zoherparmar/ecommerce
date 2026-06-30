"use client";

import Link from "next/link";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
} from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-extrabold tracking-wide"
        >
          ShopVerse
        </Link>

        {/* Search */}
        <div className="hidden w-[420px] items-center rounded-full border px-4 lg:flex">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search products..."
            className="h-11 w-full px-3 outline-none"
          />
        </div>

        {/* Menu */}
        <nav className="hidden gap-8 text-sm font-medium lg:flex">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/categories">Categories</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-5">
          <Heart className="cursor-pointer" size={22} />

          <div className="relative cursor-pointer">
            <ShoppingCart size={22} />
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white">
              2
            </span>
          </div>

          <User className="cursor-pointer" size={22} />

          <Menu className="cursor-pointer lg:hidden" size={24} />
        </div>

      </div>
    </header>
  );
}