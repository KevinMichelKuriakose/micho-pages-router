
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ProductService } from "@/services/product-services";
import { useCart } from "@/context/CartContext";

const categories = [
  { name: "All products", value: "" },
  { name: "Beauty", value: "beauty" },
  { name: "Fragrances", value: "fragrances" },
  { name: "Furniture", value: "furniture" },
  { name: "Groceries", value: "groceries" },
];

export default function ProductList() {
  const [products, setProducts] = useState<any[]>([]);
  const [category, setCategory] = useState("");

  const { searchText, addToCart } = useCart();

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await ProductService.getProducts();
        const list = response?.products || [];
        setProducts(list);
      } catch (error) {
        console.error("Unable to load products:", error);
      }
    }

    loadProducts();
  }, []);

  const filteredProducts = products.filter((product: any) => {
    const matchesCategory =
      !category || product.category === category;

    const title = (product.title || "").toLowerCase();
    const search = (searchText || "").toLowerCase();

    const matchesSearch = title.includes(search);

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#F7F6F2] py-12 md:py-16">
      <div className="micho-container">

        {/* PAGE HEADING */}
        <div className="mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#B18B70]">
            The MICHO collection
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-[#292B27] md:text-5xl">
            Discover our products
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[#77786F] md:text-base">
            Explore our collection of everyday essentials.
            Find something that makes your everyday life better.
          </p>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="mb-8 flex flex-wrap gap-3 border-b border-[#E6E3DC] pb-8">
          {categories.map((item) => (
            <button
              key={item.value}
              onClick={() => setCategory(item.value)}
              className={`rounded-full border px-5 py-2.5 text-sm transition ${
                category === item.value
                  ? "border-[#303D33] bg-[#303D33] text-white"
                  : "border-[#DCD9D0] bg-white text-[#55564F] hover:border-[#303D33] hover:text-[#303D33]"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* PRODUCT COUNT */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-[#77786F]">
            Showing{" "}
            <span className="font-semibold text-[#292B27]">
              {filteredProducts.length}
            </span>{" "}
            products
          </p>

          <p className="hidden text-xs uppercase tracking-wider text-[#77786F] sm:block">
            Everyday finds, carefully selected
          </p>
        </div>

        {/* PRODUCT GRID */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">

            {filteredProducts.map((product: any) => (
              <div key={product.id} className="group min-w-0">

                {/* PRODUCT IMAGE */}
                <Link href={`/products/${product.id}`}>
                  <div className="relative mb-4 flex h-[210px] items-center justify-center overflow-hidden rounded-lg bg-white p-5 md:h-[290px]">

                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                    />

                    {product.discountPercentage > 10 && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#E8E5DD] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#303D33]">
                        Special offer
                      </span>
                    )}

                    <span className="absolute bottom-3 right-3 text-xs text-[#77786F]">
                      View product →
                    </span>
                  </div>
                </Link>

                {/* PRODUCT DETAILS */}
                <div>
                  <p className="mb-1 text-xs capitalize text-[#77786F]">
                    {product.category}
                  </p>

                  <Link href={`/products/${product.id}`}>
                    <h2 className="line-clamp-2 min-h-10 text-sm font-medium text-[#292B27] transition hover:text-[#B18B70] md:text-base">
                      {product.title}
                    </h2>
                  </Link>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#303D33] md:text-base">
                      ${Number(product.price).toFixed(2)}
                    </p>

                    {product.rating && (
                      <span className="text-xs text-[#77786F]">
                        ★ {product.rating}
                      </span>
                    )}
                  </div>

                  {/* ADD TO CART */}
                  <button
                    onClick={() => addToCart(product)}
                    className="mt-4 w-full rounded-md border border-[#303D33] bg-[#303D33] px-3 py-3 text-xs font-medium text-white transition hover:bg-[#435548] md:text-sm"
                  >
                    Add to cart
                  </button>
                </div>

              </div>
            ))}

          </div>
        ) : (
          <div className="rounded-lg border border-[#E6E3DC] bg-white px-5 py-20 text-center">
            <p className="text-xl font-medium text-[#292B27]">
              No products found
            </p>

            <p className="mt-3 text-sm text-[#77786F]">
              Try another search or choose a different category.
            </p>

            <button
              onClick={() => setCategory("")}
              className="mt-6 rounded-md bg-[#303D33] px-6 py-3 text-sm text-white transition hover:bg-[#435548]"
            >
              View all products
            </button>
          </div>
        )}

      </div>
    </main>
  );
}
