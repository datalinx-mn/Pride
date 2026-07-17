import { createFileRoute, Link } from "@tanstack/react-router";
import { getProductById } from "~/data/products";
import { useCart } from "~/context/CartContext";
import { useState } from "react";

export const Route = createFileRoute("/products/$id")({
  head: ({ params }) => { const product = getProductById(params.id); return { meta: [{ title: `${product?.nameMn ?? "Бүтээгдэхүүн"} — Crocs Mongolia` }] }; },
  component: ProductDetail,
});

function ProductDetail() {
  const { id } = Route.useParams();
  const product = getProductById(id);
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <span className="text-6xl">🔍</span>
        <h1 className="mt-6 text-2xl font-bold text-gray-900">
          Бүтээгдэхүүн олдсонгүй
        </h1>
        <p className="mt-2 text-gray-600">
          Таны хайсан бүтээгдэхүүн байхгүй эсвэл устгагдсан байна.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-700"
        >
          ← Бүтээгдэхүүн рүү буцах
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addToCart(product.id, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const colors = [
    { bg: "#e8f5e9", fg: "#2e7d32" },
    { bg: "#fff3e0", fg: "#e65100" },
    { bg: "#e3f2fd", fg: "#1565c0" },
    { bg: "#fce4ec", fg: "#c62828" },
    { bg: "#f3e5f5", fg: "#6a1b9a" },
    { bg: "#e0f7fa", fg: "#00695c" },
    { bg: "#fff8e1", fg: "#f57f17" },
    { bg: "#fbe9e7", fg: "#bf360c" },
  ];
  const hash = product.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const color = colors[hash % colors.length];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <nav className="mb-8 text-sm text-gray-500">
        <Link to="/" className="hover:text-green-600 transition-colors">
          Нүүр
        </Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="hover:text-green-600 transition-colors">
          Бүтээгдэхүүн
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{product.nameMn}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div
          className="w-full aspect-square rounded-2xl flex items-center justify-center"
          style={{ backgroundColor: color.bg }}
        >
          <svg
            viewBox="0 0 300 180"
            className="w-2/3 h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <ellipse
              cx="150"
              cy="130"
              rx="130"
              ry="38"
              fill={color.fg}
              opacity="0.15"
            />
            <path
              d="M45 105 Q45 45 90 38 L210 38 Q255 45 255 105 L255 142 Q255 158 240 158 L60 158 Q45 158 45 142 Z"
              fill={color.fg}
              opacity="0.5"
            />
            <path
              d="M82 45 Q150 22 218 45"
              stroke={color.fg}
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              opacity="0.4"
            />
            {[68, 98, 128, 158, 188, 218].map((x, i) => (
              <circle key={i} cx={x} cy={58} r="6" fill={color.bg} opacity="0.8" />
            ))}
          </svg>
        </div>

        <div>
          <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
            {product.category}
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900">
            {product.nameMn}
          </h1>
          <p className="mt-4 text-gray-600 leading-relaxed text-lg">
            {product.descriptionMn}
          </p>

          <div className="mt-6">
            <span className="text-3xl font-bold text-gray-900">
              {product.price.toLocaleString()} ₮
            </span>
          </div>

          <div className="mt-8">
            <h3 className="font-semibold text-gray-900 mb-3">Хэмжээ сонгох:</h3>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-5 py-2.5 rounded-xl border-2 font-medium transition-all ${
                    selectedSize === size
                      ? "border-green-600 bg-green-50 text-green-700"
                      : "border-gray-200 text-gray-700 hover:border-gray-400"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            {!selectedSize && (
              <p className="mt-2 text-sm text-orange-600">Хэмжээ сонгоно уу</p>
            )}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className={`flex-1 py-3.5 px-8 rounded-full font-semibold text-lg transition-all ${
                added
                  ? "bg-green-600 text-white"
                  : selectedSize
                    ? "bg-green-600 text-white hover:bg-green-700 shadow-lg hover:shadow-xl active:scale-[0.98]"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {added ? "✓ Сагсанд нэмэгдлээ!" : "Сагсанд нэмэх"}
            </button>
            <Link
              to="/products"
              className="flex items-center justify-center gap-2 py-3.5 px-8 rounded-full font-medium text-gray-700 border-2 border-gray-200 hover:border-gray-400 transition-all"
            >
              ← Буцах
            </Link>
          </div>

          {added && (
            <div className="mt-4">
              <Link
                to="/cart"
                className="text-green-600 font-semibold hover:text-green-700 transition-colors inline-flex items-center gap-1"
              >
                Сагс үзэх →
              </Link>
            </div>
          )}

          <div className="mt-10 border-t border-gray-100 pt-8">
            <h3 className="font-semibold text-gray-900 mb-3">Бүтээгдэхүүний мэдээлэл</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">•</span>
                <span>АНУ-аас шууд импортолсон жинхэнэ Crocs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">•</span>
                <span>Croslite™ материалаар хийгдсэн — хөнгөн, эвтэйхэн</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">•</span>
                <span>Усанд тэсвэртэй, хурдан хатдаг</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">•</span>
                <span>Бүх улиралд өмсөхөд тохиромжтой</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
