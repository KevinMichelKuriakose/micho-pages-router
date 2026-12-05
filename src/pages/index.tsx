
import Link from "next/link";
import { ProductService } from "@/services/product-services";
import AddToCartButton from "@/component/AddToCartButton";

const categories = [
  {
    name: "Beauty",
    description: "Everyday beauty essentials",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700",
  },
  {
    name: "Fragrances",
    description: "Discover your signature scent",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700",
  },
  {
    name: "Furniture",
    description: "Make your space feel like home",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700",
  },
  {
    name: "Groceries",
    description: "Little things for everyday living",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=700",
  },
];

export async function getStaticProps() {
  const response = await ProductService.getProducts();
  const products = response?.products?.slice(0, 8) || [];

  return {
    props: { products },
    revalidate: 60,
  };
}

export default function HomePage({ products }: any) {
  return (
    <main className="overflow-hidden">

      {/* HERO SECTION */}
      <section className="micho-container py-8 md:py-12">
        <div className="relative flex min-h-[480px] items-center overflow-hidden rounded-xl bg-[#E8E5DD] md:min-h-[570px]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800)",
            }}
          />

          <div className="absolute inset-0 bg-black/35" />

          <div className="relative z-10 max-w-2xl px-7 py-16 text-white md:px-16">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-white/80">
              Welcome to MICHO
            </p>

            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Everything you need.
              <br />
              Nothing you don't.
            </h1>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/85 md:text-base">
              Discover thoughtful finds for your everyday life.
              Explore products that bring comfort, style and simplicity
              to your world.
            </p>

            <Link
              href="/products"
              className="mt-9 inline-flex items-center gap-3   bg-black px-7 py-4 text-sm font-semibold text-[#303D33] transition hover:bg-[#D6CFC7]"
            >
              Explore collection
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="micho-container py-16 md:py-20">
        <div className="mb-9">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#B18B70]">
            Explore MICHO
          </p>

          <h2 className="text-3xl font-semibold tracking-tight text-[#292B27] md:text-4xl">
            Shop by category
          </h2>

          <p className="mt-3 text-sm text-[#77786F]">
            Find something special for every part of your life.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              href="/products"
              key={category.name}
              className="group"
            >
              <div className="relative h-[300px] overflow-hidden rounded-lg bg-[#E8E5DD]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url(${category.image})`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-medium">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm text-white/80">
                    {category.description}
                  </p>

                  <span className="mt-4 inline-block text-sm underline underline-offset-4">
                    Explore →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-[#EEECE5] py-16 md:py-20">
        <div className="micho-container">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#B18B70]">
                Selected for you
              </p>

              <h2 className="text-3xl font-semibold tracking-tight text-[#292B27] md:text-4xl">
                Featured products
              </h2>

              <p className="mt-3 text-sm text-[#77786F]">
                A few things worth discovering.
              </p>
            </div>

            <Link
              href="/products"
              className="hidden border-b border-[#303D33] pb-1 text-sm font-medium text-[#303D33] hover:text-[#B18B70] sm:block"
            >
              View all products →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {products.map((product: any) => (
              <div key={product.id} className="group min-w-0">
                <Link href={`/products/${product.id}`}>
                  <div className="relative mb-4 flex h-[210px] items-center justify-center overflow-hidden rounded-lg bg-white p-5 md:h-[290px]">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                    />

                    <span className="absolute left-3 top-3 rounded-full bg-[#E8E5DD] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#303D33]">
                      Featured
                    </span>
                  </div>

                  <p className="mb-1 text-xs capitalize text-[#77786F]">
                    {product.category}
                  </p>

                  <h3 className="line-clamp-1 text-sm font-medium text-[#292B27] md:text-base">
                    {product.title}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-[#303D33]">
                    ${Number(product.price).toFixed(2)}
                  </p>
                </Link>

                <div className="mt-3">
                  <AddToCartButton product={product} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center sm:hidden">
            <Link
              href="/products"
              className="inline-block border-b border-[#303D33] pb-1 text-sm font-medium text-[#303D33]"
            >
              View all products →
            </Link>
          </div>
        </div>
      </section>

      {/* EDITORIAL BANNER */}
      <section className="micho-container py-16 md:py-24">
        <div className="grid overflow-hidden rounded-xl bg-[#303D33] md:grid-cols-2">
          <div className="flex flex-col justify-center px-8 py-14 text-white md:px-14 md:py-20">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#D1B49C]">
              The MICHO experience
            </p>

            <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
              Simple choices.
              <br />
              Better everyday living.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
              Explore a collection of everyday essentials,
              carefully brought together in one place.
            </p>

            <Link
              href="/products"
              className="mt-8 w-fit border border-white/60 px-6 py-3 text-sm transition hover:bg-white hover:text-[#303D33]"
            >
              Discover MICHO →
            </Link>
          </div>

          <div className="min-h-[280px] bg-cover bg-center md:min-h-[420px]"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000)",
            }}
          />
        </div>
      </section>

    </main>
  );
}
