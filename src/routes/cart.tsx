import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "~/context/CartContext";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Сагс — Crocs Mongolia" }] }),
  component: Cart,
});

function Cart() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemProduct,
  } = useCart();

  const total = getCartTotal();

  // Empty cart
  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <span className="text-6xl">🛒</span>
        <h1 className="mt-6 text-2xl font-bold text-gray-900">Таны сагс хоосон байна</h1>
        <p className="mt-2 text-gray-600">
          Дуртай Crocs загвараа сонгож, сагсандаа нэмээрэй.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 bg-green-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-green-700 transition-all shadow-md"
        >
          Дэлгүүр үзэх
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Сагс</h1>
        <button
          onClick={clearCart}
          className="text-sm text-red-500 hover:text-red-600 font-medium transition-colors"
        >
          Бүгдийг устгах
        </button>
      </div>

      {/* Cart Items */}
      <div className="space-y-4">
        {items.map((item) => {
          const product = getCartItemProduct(item);
          if (!product) return null;

          const itemTotal = product.price * item.quantity;

          // Colors for product image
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
          const hash = product.id
            .split("")
            .reduce((a, c) => a + c.charCodeAt(0), 0);
          const color = colors[hash % colors.length];

          return (
            <div
              key={`${item.productId}-${item.size}`}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white border border-gray-100 rounded-2xl p-4 shadow-sm"
            >
              {/* Product thumbnail */}
              <div
                className="w-20 h-20 rounded-xl shrink-0 flex items-center justify-center"
                style={{ backgroundColor: color.bg }}
              >
                <svg
                  viewBox="0 0 100 70"
                  className="w-12 h-auto"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <ellipse
                    cx="50"
                    cy="55"
                    rx="42"
                    ry="12"
                    fill={color.fg}
                    opacity="0.15"
                  />
                  <path
                    d="M15 45 Q15 18 30 15 L70 15 Q85 18 85 45 L85 60 Q85 65 80 65 L20 65 Q15 65 15 60 Z"
                    fill={color.fg}
                    opacity="0.5"
                  />
                  <path
                    d="M28 18 Q50 8 72 18"
                    stroke={color.fg}
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.4"
                  />
                  {[25, 40, 55, 70].map((x, i) => (
                    <circle
                      key={i}
                      cx={x}
                      cy={22}
                      r="2.5"
                      fill={color.bg}
                      opacity="0.8"
                    />
                  ))}
                </svg>
              </div>

              {/* Item info */}
              <div className="flex-1 min-w-0">
                <Link
                  to="/products/$id"
                  params={{ id: product.id }}
                  className="font-semibold text-gray-900 hover:text-green-700 transition-colors"
                >
                  {product.nameMn}
                </Link>
                <p className="text-sm text-gray-500 mt-0.5">
                  Хэмжээ: {item.size}
                </p>
                <p className="text-sm font-medium text-gray-700 mt-1">
                  {product.price.toLocaleString()} ₮
                </p>
              </div>

              {/* Quantity controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    updateQuantity(
                      item.productId,
                      item.size,
                      item.quantity - 1
                    )
                  }
                  className="w-9 h-9 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-600 hover:border-gray-400 hover:text-gray-800 transition-all font-bold"
                >
                  −
                </button>
                <span className="w-10 text-center font-semibold text-gray-900">
                  {item.quantity}
                </span>
                <button
                  onClick={() =>
                    updateQuantity(
                      item.productId,
                      item.size,
                      item.quantity + 1
                    )
                  }
                  className="w-9 h-9 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-600 hover:border-gray-400 hover:text-gray-800 transition-all font-bold"
                >
                  +
                </button>
              </div>

              {/* Item total & remove */}
              <div className="flex items-center gap-4">
                <span className="font-bold text-gray-900 w-24 text-right">
                  {itemTotal.toLocaleString()} ₮
                </span>
                <button
                  onClick={() => removeFromCart(item.productId, item.size)}
                  className="text-red-400 hover:text-red-600 transition-colors p-2"
                  aria-label="Устгах"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Order Summary */}
      <div className="mt-8 bg-gray-50 rounded-2xl p-6 sm:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Захиалгын дүн
        </h2>
        <div className="space-y-3">
          <div className="flex justify-between text-gray-600">
            <span>Бүтээгдэхүүний үнэ</span>
            <span>{total.toLocaleString()} ₮</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Хүргэлтийн төлбөр</span>
            <span>Захиалга баталгаажсаны дараа тодорхойлогдоно</span>
          </div>
          <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold text-gray-900">
            <span>Нийт дүн</span>
            <span>{total.toLocaleString()} ₮</span>
          </div>
        </div>

        <Link
          to="/checkout"
          className="mt-6 inline-block w-full sm:w-auto bg-green-600 text-white font-bold px-10 py-3.5 rounded-full hover:bg-green-700 transition-all shadow-lg hover:shadow-xl active:scale-[0.98] text-lg text-center"
        >
          Худалдан авах
        </Link>
        <p className="mt-3 text-sm text-gray-500">
          "Худалдан авах" товчийг дарснаар QPay төлбөрийн хуудас руу шилжинэ.
        </p>
      </div>
    </div>
  );
}
