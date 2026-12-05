
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="micho-container py-16 md:py-24">
      <section className="max-w-3xl mx-auto text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-[#B18B70]">
          Our Story
        </p>

        <h1 className="text-4xl md:text-6xl font-semibold text-[#303D33] mt-5">
          Shopping made thoughtful.
        </h1>

        <p className="text-[#77786F] leading-8 mt-7 text-base md:text-lg">
          Welcome to MICHO, a modern marketplace designed to make
          discovering everyday products simple and enjoyable.
          We believe good shopping should feel effortless, inspiring
          and accessible.
        </p>

        <Link href="/products" className="micho-button mt-9">
          Explore our collection
        </Link>
      </section>

      <section className="grid md:grid-cols-2 gap-10 items-center mt-20">
        <div className="rounded-xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000"
            alt="Minimal and thoughtfully designed interior"
            className="w-full h-[350px] object-cover"
          />
        </div>

        <div>
          <p className="text-sm uppercase tracking-widest text-[#B18B70]">
            What We Believe
          </p>

          <h2 className="text-3xl font-semibold text-[#303D33] mt-4">
            Less complexity. Better choices.
          </h2>

          <p className="text-[#77786F] leading-7 mt-5">
            MICHO brings different product categories together
            in one convenient shopping experience. From everyday
            essentials to lifestyle products, our goal is to make
            finding what you need easier.
          </p>
        </div>
      </section>

      <section className="bg-[#E8E5DD] rounded-xl p-10 md:p-16 text-center mt-20">
        <h2 className="text-3xl font-semibold text-[#303D33]">
          Discover something you love.
        </h2>

        <p className="text-[#77786F] mt-4">
          Explore our collection and find something for your everyday life.
        </p>

        <Link href="/products" className="micho-button mt-7">
          Start shopping
        </Link>
      </section>
    </main>
  );
}
