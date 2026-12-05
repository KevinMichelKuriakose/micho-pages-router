
import Link from "next/link";

export default function page() {
  return (
    <footer className="bg-[#303D33] text-white mt-20">
      <div className="micho-container py-14 md:py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="text-3xl font-bold tracking-[0.18em]">
              MICHO<span className="text-[#B18B70]">.</span>
            </Link>

            <p className="text-white/65 text-sm leading-7 mt-5 max-w-sm">
              Discover thoughtfully selected products for your everyday
              life. Simple choices, timeless style, and a better shopping
              experience.
            </p>

            <p className="text-[#B18B70] text-xs uppercase tracking-[0.2em] mt-7">
              Thoughtfully chosen. Made for everyday.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest mb-6">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-white/65">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest mb-6">
              Information
            </h3>

            <ul className="space-y-4 text-sm text-white/65">
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition">
                  My Account
                </Link>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/15 mt-14 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-xs text-white/50 text-center">
            © 2026 MICHO. All rights reserved.
          </p>

          <p className="text-xs text-white/50">
            Designed with simplicity.
          </p>

        </div>

      </div>
    </footer>
  );
}
