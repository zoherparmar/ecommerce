import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-slate-50 via-white to-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-12 px-6 py-20 lg:flex-row">

        {/* Left Content */}
        <div className="flex-1">

          <span className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white">
            New Collection 2026
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight md:text-6xl">
            Discover Premium
            <br />
            Fashion For
            <span className="text-blue-600"> Everyone</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-gray-600">
            Explore thousands of premium products with amazing
            discounts, fast delivery and secure payments.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="flex items-center gap-2 rounded-lg bg-black px-8 py-4 font-semibold text-white transition hover:bg-gray-800"
            >
              Shop Now
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/categories"
              className="rounded-lg border px-8 py-4 font-semibold transition hover:bg-gray-100"
            >
              Explore
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-12 flex gap-10">

            <div>
              <h2 className="text-3xl font-bold">10K+</h2>
              <p className="text-gray-500">Products</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">20K+</h2>
              <p className="text-gray-500">Customers</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">4.9★</h2>
              <p className="text-gray-500">Rating</p>
            </div>

          </div>

        </div>

        {/* Right Image */}
        <div className="flex flex-1 justify-center">

          <div className="relative h-[500px] w-[450px]">

            <Image
              src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=700"
              alt="Hero Product"
              fill
              priority
              className="rounded-3xl object-cover shadow-2xl"
            />

          </div>

        </div>

      </div>
    </section>
  );
}