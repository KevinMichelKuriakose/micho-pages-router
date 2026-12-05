
import React from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/router";

export default function AddToCartButton({ product }: { product: any }) {
  const { addToCart, setBuyNowProduct } = useCart();
  const router = useRouter();

  function handleBuyNow() {
    setBuyNowProduct(product);
    router.push("/payment-gate");
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">

      <button
        type="button"
        onClick={() => addToCart(product)}
        className="flex-1 rounded-md border border-[#303D33] bg-[#303D33] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#435548]"
      >
        Add to cart
      </button>

      <button
        type="button"
        onClick={handleBuyNow}
        className="flex-1 rounded-md border border-[#303D33] bg-transparent px-6 py-4 text-sm font-medium text-[#303D33] transition hover:bg-[#303D33] hover:text-white"
      >
        Buy now
      </button>

    </div>
  );
}
