
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useCart } from "@/context/CartContext";

export default function PaymentGate() {
  const { buyNowProduct, clearCart } = useCart();
  const router = useRouter();

  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const items = Array.isArray(buyNowProduct)
    ? buyNowProduct
    : buyNowProduct
      ? [buyNowProduct]
      : [];

  const subtotal = items.reduce(
    (total, item) => total + item.price,
    0
  );

  const delivery = 0;
  const total = subtotal + delivery;

  function handlePayment() {
    clearCart();
    setPaymentSuccess(true);
  }

  if (items.length === 0 && !paymentSuccess) {
    return (
      <main className="micho-container min-h-[70vh] flex flex-col items-center justify-center text-center">
        <div className="text-5xl mb-5">🛍️</div>
        <h1 className="text-3xl font-semibold text-[#303D33]">
          No order to review
        </h1>
        <p className="mt-3 text-[#77786F]">
          Add something to your cart before continuing.
        </p>
        <Link href="/products" className="micho-button mt-7">
          Explore products
        </Link>
      </main>
    );
  }

  if (paymentSuccess) {
    return (
      <main className="micho-container min-h-[70vh] flex flex-col items-center justify-center text-center">
        <div className="text-6xl text-green-600 mb-5">✓</div>

        <h1 className="text-3xl font-semibold text-[#303D33]">
          Payment Successful!
        </h1>

        <p className="text-[#77786F] mt-3">
          Thank you for shopping with MICHO.
          Your order has been placed successfully.
        </p>

        <Link href="/products" className="micho-button mt-7">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="micho-container py-12 md:py-16">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.2em] text-[#B18B70] mb-3">
            MICHO / Checkout
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold text-[#303D33]">
            Review your order
          </h1>
          <p className="text-[#77786F] mt-3">
            Check your items and order total before proceeding.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8">
          <section className="bg-white border border-[#E6E3DC] rounded-xl p-5 md:p-7">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-[#292B27]">
                Order items
              </h2>
              <span className="text-sm text-[#77786F]">
                {items.length} item(s)
              </span>
            </div>

            <div className="space-y-5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-[#E6E3DC] pb-5 last:border-0 last:pb-0"
                >
                  <div className="w-20 h-24 bg-[#F7F6F2] rounded-lg flex items-center justify-center p-2 shrink-0">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-[#292B27] line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#77786F] mt-2">
                      {item.category}
                    </p>
                    <p className="font-semibold text-[#303D33] mt-3">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside className="bg-white border border-[#E6E3DC] rounded-xl p-6 h-fit">
            <h2 className="text-xl font-semibold text-[#292B27] mb-6">
              Order summary
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between text-[#77786F]">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-[#77786F]">
                <span>Delivery</span>
                <span>Free</span>
              </div>

              <div className="border-t border-[#E6E3DC] pt-4 flex justify-between text-base font-semibold text-[#303D33]">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePayment}
              className="w-full mt-7 py-4 rounded-md bg-[#303D33] text-white hover:bg-[#435548] transition"
            >
              Pay Now
            </button>

            <Link
              href="/products"
              className="block text-center text-sm text-[#303D33] underline mt-6"
            >
              Continue shopping
            </Link>
          </aside>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => router.push("/cart")}
            className="text-sm text-[#77786F] hover:text-[#303D33]"
          >
            ← Back to cart
          </button>
        </div>
      </div>
    </main>
  );
}
