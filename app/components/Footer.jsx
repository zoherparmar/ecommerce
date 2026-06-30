import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300">

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">

        {/* Company */}
        <div>
          <h2 className="text-3xl font-bold text-white">
            ShopVerse
          </h2>

          <p className="mt-5 leading-7">
            Shop the latest fashion, electronics, furniture and
            accessories with premium quality at affordable prices.
          </p>

          <div className="mt-6 space-y-3">

            <div className="flex items-center gap-3">
              <MapPin size={18} />
              <span>New York, USA</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} />
              <span>+1 987 654 3210</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={18} />
              <span>support@shopverse.com</span>
            </div>

          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-xl font-semibold text-white">
            Quick Links
          </h3>

          <ul className="space-y-3">

            <li>
              <Link href="/">Home</Link>
            </li>

            <li>
              <Link href="/products">Products</Link>
            </li>

            <li>
              <Link href="/categories">Categories</Link>
            </li>

            <li>
              <Link href="/about">About</Link>
            </li>

            <li>
              <Link href="/contact">Contact</Link>
            </li>

          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="mb-5 text-xl font-semibold text-white">
            Customer Service
          </h3>

          <ul className="space-y-3">

            <li>
              <Link href="#">Track Order</Link>
            </li>

            <li>
              <Link href="#">Return Policy</Link>
            </li>

            <li>
              <Link href="#">Shipping</Link>
            </li>

            <li>
              <Link href="#">Privacy Policy</Link>
            </li>

            <li>
              <Link href="#">FAQs</Link>
            </li>

          </ul>
        </div>

        {/* Newsletter */}
        <div>

          <h3 className="mb-5 text-xl font-semibold text-white">
            Newsletter
          </h3>

          <p>
            Subscribe to receive updates about our latest products
            and exclusive offers.
          </p>

          <div className="mt-6">

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-700 bg-transparent px-4 py-3 outline-none"
            />

            <button className="mt-4 w-full rounded-lg bg-white py-3 font-semibold text-black transition hover:bg-gray-200">
              Subscribe
            </button>

          </div>

          {/* Social Icons */}

          <div className="mt-8 flex gap-4">

            <Link
              href="#"
              className="rounded-full bg-gray-800 p-3 transition hover:bg-white hover:text-black"
            >
              <FaFacebookF size={18} />
            </Link>

            <Link
              href="#"
              className="rounded-full bg-gray-800 p-3 transition hover:bg-white hover:text-black"
            >
             <FaInstagram size={18} />
            </Link>

            <Link
              href="#"
              className="rounded-full bg-gray-800 p-3 transition hover:bg-white hover:text-black"
            >
              <FaXTwitter size={18} />
            </Link>

            <Link
              href="#"
              className="rounded-full bg-gray-800 p-3 transition hover:bg-white hover:text-black"
            >
              <FaYoutube size={18} />
            </Link>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-gray-800">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm md:flex-row">

          <p>
            © 2026 ShopVerse. All Rights Reserved.
          </p>

          <div className="flex gap-6">

            <Link href="#">
              Terms
            </Link>

            <Link href="#">
              Privacy
            </Link>

            <Link href="#">
              Cookies
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}