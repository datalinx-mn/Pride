import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useCart } from "~/context/CartContext";
import { createInvoice } from "~/lib/qpay";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Захиалга баталгаажуулах — Crocs Mongolia" }] }),
  component: Checkout,
});

function Checkout() {
  const { items, getCartTotal, getCartItemProduct, clearCart } = useCart();
  const navigate = useNavigate();
  const total = getCartTotal();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Redirect to cart if empty
  useEffect(() => {
    if (items.length === 0) {
      navigate({ to: "/cart" });
    }
  }, [items, navigate]);

  if (items.length === 0) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError("Нэр, утас, хаяг заавал бөглөнө үү.");
      return;
    }

    setLoading(true);

    try {
      // Generate a unique order ID
      const orderId = `CROCS-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      // Build the callback URL
      const origin = window.location.origin;
      const callbackUrl = `${origin}/payment/callback`;

      // Map cart items for the invoice
      const invoiceItems = items.map((item) => {
        const product = getCartItemProduct(item);
        return {
          productId: item.productId,
          size: item.size,
          quantity: item.quantity,
          name: product?.nameMn ?? item.productId,
          price: product?.price ?? 0,
        };
      });

      const result = await createInvoice({
        data: {
          items: invoiceItems,
          total,
          customerName: name.trim(),
          customerPhone: phone.trim(),
          callbackUrl,
          orderId,
        },
      });

      if (result.success && result.invoice) {
        // Store order ID in sessionStorage for callback
        sessionStorage.setItem("lastOrderId", orderId);
        sessionStorage.setItem("lastInvoiceId", result.invoice.invoice_id);

        // Redirect to QPay payment page
        window.location.href = result.invoice.qPay_shortUrl;
      } else {
        setError(
          result.error || "Төлбөрийн нэхэмжлэх үүсгэхэд алдаа гарлаа. Дахин оролдоно уу."
        );
        setLoading(false);
      }
    } catch (err) {
      setError(
        "Сервертэй холбогдоход алдаа гарлаа. Интернет холболтоо шалгаад дахин оролдоно уу."
      );
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
        Захиалга баталгаажуулах
      </h1>
      <p className="text-gray-600 mb-10">
        Доорх мэдээллээ бөглөж, QPay-аар төлбөрөө төлнө үү.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Customer form */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-1.5">
                Нэр <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Таны нэр"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-900"
                required
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-1.5">
                Утас <span className="text-red-500">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9999-9999"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-900"
                required
              />
            </div>

            <div>
              <label htmlFor="address" className="block text-sm font-semibold text-gray-900 mb-1.5">
                Хаяг <span className="text-red-500">*</span>
              </label>
              <textarea
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Хүргэлтийн хаяг (дүүрэг, хороо, байр, тоот...)"
                rows={2}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-900 resize-none"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-1.5">
                И-мэйл <span className="text-gray-400 text-xs">(заавал биш)</span>
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tanii@email.mn"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-900"
              />
            </div>

            {/* Error message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-green-600 text-white font-bold text-lg rounded-full hover:bg-green-700 transition-all shadow-lg hover:shadow-xl active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Төлбөрт шилжиж байна...
                </>
              ) : (
                <>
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
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                  QPay-аар төлөх
                </>
              )}
            </button>

            <Link
              to="/cart"
              className="block text-center text-gray-600 hover:text-gray-800 transition-colors text-sm"
            >
              ← Сагс руу буцах
            </Link>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-2">
          <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Таны захиалга
            </h2>

            <div className="space-y-3 max-h-64 overflow-y-auto">
              {items.map((item) => {
                const product = getCartItemProduct(item);
                if (!product) return null;
                return (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="flex justify-between text-sm"
                  >
                    <div>
                      <span className="font-medium text-gray-900">
                        {product.nameMn}
                      </span>
                      <span className="text-gray-500 ml-1">
                        ({item.size}) x{item.quantity}
                      </span>
                    </div>
                    <span className="text-gray-700 font-medium">
                      {(product.price * item.quantity).toLocaleString()} ₮
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-gray-200 mt-4 pt-4 space-y-2">
              <div className="flex justify-between text-gray-600 text-sm">
                <span>Бүтээгдэхүүний үнэ</span>
                <span>{total.toLocaleString()} ₮</span>
              </div>
              <div className="flex justify-between text-gray-600 text-sm">
                <span>Хүргэлтийн төлбөр</span>
                <span>Тодорхойлогдоогүй</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t border-gray-200">
                <span>Нийт</span>
                <span>{total.toLocaleString()} ₮</span>
              </div>
            </div>

            <div className="mt-4 bg-green-50 rounded-xl p-3 text-sm text-green-800">
              <p className="flex items-start gap-2">
                <span>🔒</span>
                <span>
                  Төлбөрийн мэдээлэл QPay-аар аюулгүй боловсруулагдана. Таны
                  картын мэдээлэл бидэнд харагдахгүй.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
