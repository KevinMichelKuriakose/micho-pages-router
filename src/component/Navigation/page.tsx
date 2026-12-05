
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
export default function Navigation() {
  const { cartItems, searchText, setSearchText } = useCart();
  const router = useRouter();

  function handlesearch(e: React.ChangeEvent<HTMLInputElement>) {
    router.push('/products')
    setSearchText(e.target.value.toLowerCase())
  }
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E6E3DC] bg-[#F7F6F2]/95 backdrop-blur-md">

      {/* Announcement bar */}
      <div className="bg-[#303D33] px-4 py-2 text-center text-xs tracking-wider text-white">
        Thoughtful finds for your everyday life.
      </div>

      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">

        {/* Main navigation */}
        <div className="flex h-20 items-center justify-between gap-5">

          {/* Brand */}
          <Link href="/" className="shrink-0">
            <span className="text-3xl font-bold tracking-[0.16em] text-[#303D33]">
              MICHO
            </span>
          </Link>

          {/* Navigation links */}
          <nav className="hidden items-center gap-7 lg:flex">
            <Link href="/" className="text-sm text-[#292B27] transition hover:text-[#B18B70]">
              Home
            </Link>

            <Link href="/products" className="text-sm text-[#292B27] transition hover:text-[#B18B70]">
              Shop
            </Link>

            <Link href="/about" className="text-sm text-[#292B27] transition hover:text-[#B18B70]">
              About
            </Link>

            <Link href="/contact" className="text-sm text-[#292B27] transition hover:text-[#B18B70]">
              Contact
            </Link>
          </nav>

          {/* Desktop search */}
          <div className="hidden max-w-xs flex-1 xl:block">
            <div className="flex items-center gap-3 rounded-md border border-[#E6E3DC] bg-white px-4 py-3">
              <svg
                className="h-4 w-4 text-[#77786F]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" strokeWidth="1.7" />
                <path d="m16 16 4 4" strokeWidth="1.7" />
              </svg>

              <input
                type="text"
                placeholder="Search products..."
                value={searchText}
                // onChange={(e) => setSearchText(e.target.value)}
                onChange={handlesearch}
                className="w-full bg-transparent text-sm text-[#292B27] outline-none placeholder:text-[#999990]"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-4 sm:gap-6">

            <Link
              href="/login"
              className="text-sm font-medium text-[#303D33] transition hover:text-[#B18B70]"
            >
              Login
            </Link>

            <Link
              href="/cart"
              aria-label="Shopping cart"
              className="relative flex items-center gap-2 text-[#303D33] transition hover:text-[#B18B70]"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M3 3h2l2.2 12.2a2 2 0 0 0 2 1.8h8.9a2 2 0 0 0 2-1.7L22 7H6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="21" r="1" />
                <circle cx="18" cy="21" r="1" />
              </svg>

              <span className="hidden text-sm sm:block">Cart</span>

              {cartItems.length > 0 && (
                <span className="absolute -right-3 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B18B70] px-1 text-[10px] font-semibold text-white">
                  {cartItems.length}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile and tablet search */}
        <div className="pb-4 xl:hidden">
          <input
            type="text"
            placeholder="Search products..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full rounded-md border border-[#E6E3DC] bg-white px-4 py-3 text-sm text-[#292B27] outline-none placeholder:text-[#999990] focus:border-[#303D33]"
          />
        </div>
      </div>
    </header>
  );
}
