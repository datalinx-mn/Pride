import { createFileRoute, Link } from "@tanstack/react-router";
import { checkPayment } from "~/lib/qpay";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/payment/callback")({
  head: () => ({ meta: [{ title: "Төлбөрийн төлөв — Crocs Mongolia" }] }),
  component: PaymentCallback,
});

type PaymentState = "checking" | "success" | "failed" | "error";

function PaymentCallback() {
  const [state, setState] = useState<PaymentState>("checking");
  const [message, setMessage] = useState("");
  const [orderId, setOrderId] = useState("");
  const [amount, setAmount] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const invoiceId = params.get("invoice_id");

    if (!invoiceId) {
      // Try from sessionStorage
      const storedInvoiceId = sessionStorage.getItem("lastInvoiceId");
      const storedOrderId = sessionStorage.getItem("lastOrderId");

      if (storedInvoiceId) {
        setOrderId(storedOrderId || "");
        verifyPayment(storedInvoiceId);
      } else {
        setState("error");
        setMessage("Төлбөрийн мэдээлэл олдсонгүй.");
      }
      return;
    }

    const storedOrderId = sessionStorage.getItem("lastOrderId");
    setOrderId(storedOrderId || "");
    verifyPayment(invoiceId);
  }, []);

  async function verifyPayment(invoiceId: string) {
    try {
      const result = await checkPayment({
        data: { invoiceId },
      });

      if (result.success && result.status) {
        if (result.status.status === "PAID") {
          setState("success");
          setAmount(result.status.amount || result.status.paid_amount || 0);
          setMessage("Таны төлбөр амжилттай хийгдлээ. Баярлалаа!");
          // Clear cart and session
          sessionStorage.removeItem("lastOrderId");
          sessionStorage.removeItem("lastInvoiceId");
        } else if (result.status.status === "PENDING") {
          setState("checking");
          setMessage("Төлбөр хүлээгдэж байна. Та төлбөрөө хийгээгүй бол QPay апп-аар төлнө үү.");
          // Keep checking
          setTimeout(() => verifyPayment(invoiceId), 5000);
        } else {
          setState("failed");
          setMessage(
            "Төлбөр амжилтгүй боллоо. Та дахин оролдох эсвэл өөр төлбөрийн хэрэгсэл ашиглана уу."
          );
        }
      } else {
        setState("error");
        setMessage(result.error || "Төлбөрийн төлөв шалгахад алдаа гарлаа.");
      }
    } catch {
      setState("error");
      setMessage("Сервертэй холбогдоход алдаа гарлаа.");
    }
  }

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      {/* Checking state */}
      {state === "checking" && (
        <>
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-yellow-100 mb-6">
            <svg
              className="animate-spin h-10 w-10 text-yellow-600"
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
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Төлбөр шалгаж байна
          </h1>
          <p className="text-gray-600">{message}</p>
        </>
      )}

      {/* Success state */}
      {state === "success" && (
        <>
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            🎉 Төлбөр амжилттай!
          </h1>
          <p className="text-gray-600 mb-2">{message}</p>
          {orderId && (
            <p className="text-sm text-gray-500 mb-6">
              Захиалгын дугаар: <span className="font-mono font-semibold">{orderId}</span>
            </p>
          )}
          {amount > 0 && (
            <p className="text-lg font-semibold text-green-700 mb-6">
              Нийт төлсөн: {amount.toLocaleString()} ₮
            </p>
          )}
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-green-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-green-700 transition-all shadow-md"
          >
            Нүүр хуудас руу
          </Link>
        </>
      )}

      {/* Failed state */}
      {state === "failed" && (
        <>
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-100 mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-red-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Төлбөр амжилтгүй
          </h1>
          <p className="text-gray-600 mb-6">{message}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/cart"
              className="inline-flex items-center justify-center gap-2 bg-green-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-green-700 transition-all shadow-md"
            >
              Дахин оролдох
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 font-semibold px-8 py-3 rounded-full hover:border-gray-400 transition-all"
            >
              Нүүр хуудас
            </Link>
          </div>
        </>
      )}

      {/* Error state */}
      {state === "error" && (
        <>
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-orange-100 mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-orange-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Алдаа гарлаа
          </h1>
          <p className="text-gray-600 mb-6">{message}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/cart"
              className="inline-flex items-center justify-center gap-2 bg-green-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-green-700 transition-all shadow-md"
            >
              Сагс руу
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 font-semibold px-8 py-3 rounded-full hover:border-gray-400 transition-all"
            >
              Нүүр хуудас
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
