/**
 * QPay server functions — exposed to the client via TanStack Start server functions.
 * These run ONLY on the server. Credentials are never exposed to the browser.
 */
import { createServerFn } from "@tanstack/react-start";
import {
  createQPayInvoice,
  checkQPayInvoice,
  type QPayInvoiceResponse,
  type QPayInvoiceStatus,
} from "./qpay-client";

/**
 * Create a QPay invoice from the cart data.
 * Called when the customer clicks "QPay-аар төлөх" on the checkout page.
 */
export const createInvoice = createServerFn({ method: "POST" })
  .validator(
    (data: {
      items: { productId: string; size: string; quantity: number; name: string; price: number }[];
      total: number;
      customerName: string;
      customerPhone: string;
      callbackUrl: string;
      orderId: string;
    }) => data
  )
  .handler(async ({ data }) => {
    const { items, total, customerName, customerPhone, callbackUrl, orderId } = data;

    // Build a human-readable description
    const itemList = items
      .map((item) => `${item.name} (${item.size}) x${item.quantity}`)
      .join(", ");

    const description = `Crocs Mongolia захиалга #${orderId}: ${itemList}`;

    console.log(`[QPay] Creating invoice for order ${orderId}, amount: ${total} ₮`);

    try {
      const invoice = await createQPayInvoice({
        sender_invoice_no: orderId,
        invoice_receiver_code: customerPhone || customerName,
        invoice_description: description.slice(0, 500), // QPay may limit description length
        amount: total,
        callback_url: callbackUrl,
      });

      console.log(`[QPay] Invoice created: ${invoice.invoice_id}`);
      return { success: true as const, invoice };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Тодорхойгүй алдаа";
      console.error(`[QPay] Invoice creation failed:`, message);
      return { success: false as const, error: message };
    }
  });

/**
 * Check the payment status of a QPay invoice.
 * Called on the callback page to verify if payment was completed.
 */
export const checkPayment = createServerFn({ method: "GET" })
  .validator((data: { invoiceId: string }) => data)
  .handler(async ({ data }) => {
    const { invoiceId } = data;

    console.log(`[QPay] Checking payment for invoice: ${invoiceId}`);

    try {
      const status = await checkQPayInvoice(invoiceId);
      console.log(`[QPay] Invoice ${invoiceId} status: ${status.status}`);
      return { success: true as const, status };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Тодорхойгүй алдаа";
      console.error(`[QPay] Payment check failed:`, message);
      return { success: false as const, error: message };
    }
  });
