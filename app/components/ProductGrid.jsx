import ProductCard from "./ProductCard";
import products from "../data/products";

export default function ProductGrid() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mb-12 text-center">

          <p className="font-semibold uppercase tracking-widest text-blue-600">
            Featured Collection
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Our Best Products
          </h2>

          <p className="mt-4 text-gray-500">
            Discover our most popular products with premium quality.
          </p>

        </div>

        {/* Product Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </div>
    </section>
  );
}