import { Link, useRouterState } from "@tanstack/react-router";
import { useCart } from "~/context/CartContext";
import { useState } from "react";

export function Header() {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouterState();

  const isActive = (path: string) => {
    return router.location.pathname === path;
  };

  const linkClass = (path: string) =>
    `text-sm font-medium transition-colors hover:text-green-600 ${
      isActive(path) ? "text-green-700" : "text-gray-700"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl">🐊</span>
            <span className="text-xl font-bold text-gray-900">
              Crocs <span className="text-green-600">Mongolia</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className={linkClass("/")}>
              Нүүр
            </Link>
            <Link to="/products" className={linkClass("/products")}>
              Бүтээгдэхүүн
            </Link>
            <Link to="/delivery" className={linkClass("/delivery")}>
              Хүргэлт
            </Link>
            <Link to="/contact" className={linkClass("/contact")}>
              Холбоо барих
            </Link>
          </nav>

          {/* Cart + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              to="/cart"
              className="relative p-2 text-gray-700 hover:text-green-600 transition-colors"
              aria-label="Сагс"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 003 3h4.5a3 3 0 003-3H7.5zm-1.5-3.75h12.114a1.5 1.5 0 001.424-1.026l1.212-4.546A1.5 1.5 0 0019.363 3H5.636a1.5 1.5 0 00-1.424 1.026L3 8.546A1.5 1.5 0 004.364 10.5H6z"
                />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-green-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-gray-700 hover:text-green-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Цэс"
            >
              {mobileMenuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-100 pt-3 flex flex-col gap-3">
            <Link
              to="/"
              className={linkClass("/") + " px-2 py-1"}
              onClick={() => setMobileMenuOpen(false)}
            >
              Нүүр
            </Link>
            <Link
              to="/products"
              className={linkClass("/products") + " px-2 py-1"}
              onClick={() => setMobileMenuOpen(false)}
            >
              Бүтээгдэхүүн
            </Link>
            <Link
              to="/delivery"
              className={linkClass("/delivery") + " px-2 py-1"}
              onClick={() => setMobileMenuOpen(false)}
            >
              Хүргэлт
            </Link>
            <Link
              to="/contact"
              className={linkClass("/contact") + " px-2 py-1"}
              onClick={() => setMobileMenuOpen(false)}
            >
              Холбоо барих
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
