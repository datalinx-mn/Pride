import { Link } from "@tanstack/react-router";
import type { Product } from "~/data/products";

// Generate a unique SVG placeholder for each product based on its ID
function ProductImage({ product }: { product: Product }) {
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
    <div
      className="w-full aspect-square rounded-xl flex items-center justify-center"
      style={{ backgroundColor: color.bg }}
    >
      <svg
        viewBox="0 0 200 120"
        className="w-3/4 h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Crocs-style clog silhouette */}
        <ellipse
          cx="100"
          cy="85"
          rx="85"
          ry="25"
          fill={color.fg}
          opacity="0.2"
        />
        <path
          d="M30 70 Q30 30 60 25 L140 25 Q170 30 170 70 L170 95 Q170 105 160 105 L40 105 Q30 105 30 95 Z"
          fill={color.fg}
          opacity="0.6"
        />
        {/* Strap */}
        <path
          d="M55 30 Q100 15 145 30"
          stroke={color.fg}
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />
        {/* Holes (classic Crocs look) */}
        {[45, 65, 85, 105, 125, 145].map((x, i) => (
          <circle
            key={i}
            cx={x}
            cy={38}
            r="4"
            fill={color.bg}
            opacity="0.8"
          />
        ))}
        {/* Product name initials */}
        <text
          x="100"
          y="80"
          textAnchor="middle"
          fill={color.fg}
          fontSize="14"
          fontWeight="bold"
          opacity="0.4"
        >
          {product.nameMn.slice(0, 2)}
        </text>
      </svg>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/products/$id"
      params={{ id: product.id }}
      className="group block bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
    >
      <ProductImage product={product} />
      <div className="p-4">
        <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
          {product.category}
        </span>
        <h3 className="mt-2 font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
          {product.nameMn}
        </h3>
        <p className="mt-1 text-sm text-gray-500 line-clamp-2">
          {product.descriptionMn}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">
            {product.price.toLocaleString()} ₮
          </span>
          <span className="text-sm font-medium text-green-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
            Дэлгэрэнгүй
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
