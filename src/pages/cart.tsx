
import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/router";

export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    clearCart,
    setBuyNowProduct,
  } = useCart();

  const router = useRouter();

  const totalPrice = cartItems.reduce(
    (sum: number, item: any) => sum + (Number(item.price) || 0),
    0
  );

  function handleBuyAll() {
    setBuyNowProduct(cartItems);
    router.push("/payment-gate");
  }

  return (
    <main className="min-h-screen bg-[#F7F6F2] py-12 md:py-20">
      <div className="micho-container">

        {/* Heading */}
        <div className="mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#B18B70]">
            Your MICHO selection
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-[#292B27] md:text-5xl">
            Shopping cart
          </h1>

          <p className="mt-4 text-sm text-[#77786F]">
            {cartItems.length} product(s) in your cart
          </p>
        </div>

        {cartItems.length === 0 ? (
          /* Empty cart */
          <div className="rounded-xl border border-[#E6E3DC] bg-white px-6 py-20 text-center">
            <div className="mb-6 text-5xl text-[#B18B70]">
              ♡
            </div>

            <h2 className="text-2xl font-semibold text-[#292B27]">
              Your cart is waiting
            </h2>

            <p className="mt-3 text-sm text-[#77786F]">
              Looks like you haven't added anything yet.
              Discover something special at MICHO.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-block rounded-md bg-[#303D33] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#435548]"
            >
              Explore products →
            </Link>
          </div>
        ) : (
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_360px]">

            {/* Cart items */}
            <div className="space-y-4">
              {cartItems.map((item: any, index: number) => (
                <div
                  key={`${item.id}-${index}`}
                  className="flex flex-col gap-5 rounded-xl border border-[#E6E3DC] bg-white p-5 sm:flex-row sm:items-center"
                >

                  {/* Product image */}
                  <Link
                    href={`/products/${item.id}`}
                    className="flex h-32 w-full shrink-0 items-center justify-center rounded-lg bg-[#F7F6F2] p-4 sm:w-32"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-full w-full object-contain"
                    />
                  </Link>

                  {/* Product information */}
                  <div className="min-w-0 flex-1">
                    <p className="mb-2 text-xs capitalize text-[#77786F]">
                      {item.category}
                    </p>

                    <Link href={`/products/${item.id}`}>
                      <h2 className="text-base font-medium text-[#292B27] hover:text-[#B18B70]">
                        {item.title}
                      </h2>
                    </Link>

                    <p className="mt-3 text-lg font-semibold text-[#303D33]">
                      ${Number(item.price).toFixed(2)}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                    <button
                      onClick={() => router.push(`/products/${item.id}`)}
                      className="text-sm text-[#303D33] underline underline-offset-4 hover:text-[#B18B70]"
                    >
                      View
                    </button>

                    <button
                      onClick={() => removeFromCart(index)}
                      className="text-sm text-red-700 transition hover:text-red-900"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <div className="flex flex-wrap justify-between gap-4 pt-4">
                <Link
                  href="/products"
                  className="text-sm font-medium text-[#303D33] underline underline-offset-4"
                >
                  ← Continue shopping
                </Link>

                <button
                  onClick={clearCart}
                  className="text-sm text-[#77786F] transition hover:text-red-700"
                >
                  Clear cart
                </button>
              </div>
            </div>

            {/* Order summary */}
            <aside className="rounded-xl border border-[#E6E3DC] bg-white p-7 lg:sticky lg:top-32">
              <h2 className="text-xl font-semibold text-[#292B27]">
                Order summary
              </h2>

              <div className="my-6 border-t border-[#E6E3DC]" />

              <div className="flex justify-between text-sm text-[#77786F]">
                <span>Products</span>
                <span>{cartItems.length}</span>
              </div>

              <div className="mt-5 flex justify-between text-sm text-[#77786F]">
                <span>Delivery</span>
                <span>Calculated later</span>
              </div>

              <div className="my-6 border-t border-[#E6E3DC]" />

              <div className="flex items-center justify-between">
                <span className="font-medium text-[#292B27]">
                  Total
                </span>

                <span className="text-2xl font-semibold text-[#303D33]">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>

              <button
                onClick={handleBuyAll}
                className="mt-8 w-full rounded-md bg-[#303D33] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#435548]"
              >
                Proceed to checkout →
              </button>

              <p className="mt-4 text-center text-xs leading-6 text-[#77786F]">
                Thank you for choosing MICHO.
              </p>
            </aside>

          </div>
        )}
      </div>
    </main>
  );
}
