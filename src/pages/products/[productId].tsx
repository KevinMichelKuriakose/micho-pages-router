
import { ProductService } from "@/services/product-services";
import AddToCartButton from "@/component/AddToCartButton";
import Link from "next/link";

export async function getServerSideProps(context: any) {
  const productId = context.params.productId;

  const product = await ProductService.getProductById(productId);

  return {
    props: { product },
  };
}

export default function ProductPage({ product }: any) {
  if (!product || !product.id) {
    return (
      <main className="micho-container py-24 text-center">
        <h1 className="text-3xl font-semibold text-[#292B27]">
          Product not found
        </h1>
        <Link
          href="/products"
          className="mt-6 inline-block text-sm text-[#303D33] underline"
        >
          Back to products
        </Link>
      </main>
    );
  }

  const productImage = product.images?.[0] || product.thumbnail;

  return (
    <main className="min-h-screen bg-[#F7F6F2] py-12 md:py-20">
      <div className="micho-container">

        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-[#77786F]">
          <Link href="/" className="hover:text-[#303D33]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-[#303D33]">Shop</Link>
          <span className="mx-2">/</span>
          <span className="capitalize">{product.category}</span>
        </div>

        {/* Product content */}
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">

          {/* Product image */}
          <div className="flex min-h-[350px] items-center justify-center rounded-xl bg-white p-8 md:min-h-[550px] md:p-12">
            <img
              src={productImage}
              alt={product.title}
              className="max-h-[450px] w-full object-contain"
            />
          </div>

          {/* Product information */}
          <div className="flex flex-col justify-center">

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B18B70]">
              {product.category}
            </p>

            <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#292B27] md:text-5xl">
              {product.title}
            </h1>

            {product.rating && (
              <div className="mt-5 flex items-center gap-2 text-sm text-[#77786F]">
                <span className="text-[#B18B70]">★</span>
                <span>{product.rating} / 5</span>
                {product.reviews?.length > 0 && (
                  <span>({product.reviews.length} reviews)</span>
                )}
              </div>
            )}

            <p className="mt-7 text-2xl font-semibold text-[#303D33]">
              ${Number(product.price).toFixed(2)}
            </p>

            {product.discountPercentage > 0 && (
              <p className="mt-2 text-sm text-[#77786F]">
                {Number(product.discountPercentage).toFixed(1)}% discount
              </p>
            )}

            <div className="my-8 border-t border-[#E6E3DC]" />

            <p className="text-sm leading-8 text-[#77786F]">
              {product.description}
            </p>

            <div className="mt-8 space-y-3 text-sm text-[#55564F]">
              {product.brand && (
                <p>
                  <span className="font-semibold text-[#292B27]">Brand:</span>{" "}
                  {product.brand}
                </p>
              )}

              {product.stock !== undefined && (
                <p>
                  <span className="font-semibold text-[#292B27]">Availability:</span>{" "}
                  {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                </p>
              )}
            </div>

            <div className="mt-10">
              <AddToCartButton product={product} />
            </div>

            <p className="mt-6 text-xs leading-6 text-[#77786F]">
              Thoughtful finds for your everyday life. Thank you for shopping
              with MICHO.
            </p>

          </div>
        </div>
      </div>
    </main>
  );
}
