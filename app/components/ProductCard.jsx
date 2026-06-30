"use client";

import Image from "next/image";
import { Heart, Star, ShoppingCart } from "lucide-react";

export default function ProductCard({ product }) {
  return (
    <div className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Product Image */}
      <div className="relative h-72 overflow-hidden bg-gray-100">

        {/* Discount Badge */}
        <span className="absolute left-4 top-4 z-10 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
          -{product.discount}%
        </span>

        {/* Wishlist */}
        <button className="absolute right-4 top-4 z-10 rounded-full bg-white p-2 shadow-md transition hover:bg-gray-100">
          <Heart size={18} />
        </button>

        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      {/* Product Info */}
      <div className="p-5">

        <p className="text-sm text-gray-500">
          {product.category}
        </p>

        <h3 className="mt-2 text-lg font-semibold">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="mt-3 flex items-center gap-1">

          <Star
            size={16}
            className="fill-yellow-400 text-yellow-400"
          />

          <span className="font-medium">
            {product.rating}
          </span>

        </div>

        {/* Price */}
        <div className="mt-4 flex items-center gap-3">

          <span className="text-2xl font-bold">
            ${product.price}
          </span>

          <span className="text-gray-400 line-through">
            ${product.oldPrice}
          </span>

        </div>

        {/* Button */}
        <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-black py-3 font-semibold text-white transition hover:bg-gray-800">

          <ShoppingCart size={18} />

          Add to Cart

        </button>

      </div>

    </div>
  );
}