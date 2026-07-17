import { createFileRoute } from "@tanstack/react-router";
import { products } from "~/data/products";
import { ProductCard } from "~/components/ProductCard";
import { useState } from "react";

export const Route = createFileRoute("/products")({
  head: () => ({ meta: [{ title: "Бүтээгдэхүүн — Crocs Mongolia" }] }),
  component: Products,
});

function Products() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Бүгд");

  const categories = ["Бүгд", ...new Set(products.map((p) => p.category))];

  const filtered =
    selectedCategory === "Бүгд"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Page Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
          Бүтээгдэхүүн
        </h1>
        <p className="mt-3 text-gray-600 text-lg">
          Жинхэнэ Crocs загварууд — хүссэн загвараа сонгоорой
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCategory === cat
                ? "bg-green-600 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-20">
          <span className="text-6xl">🔍</span>
          <p className="mt-4 text-gray-500 text-lg">
            Энэ төрөлд бүтээгдэхүүн олдсонгүй.
          </p>
        </div>
      )}
    </div>
  );
}
