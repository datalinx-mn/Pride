/**
 * QPay API client — server-side only.
 * Never import this module from client code.
 *
 * QPay v2 REST API reference:
 * - Auth:  POST /v2/auth/token  (Basic auth → Bearer token)
 * - Invoice: POST /v2/invoice
 * - Check:  GET  /v2/invoice/{invoice_id}
 */

const QPAY_BASE_URL = "https://api.qpay.mn";

interface QPayConfig {
  username: string;
  password: string;
  invoiceCode: string;
}

interface QPayTokenResponse {
  token_type: string;
  refresh_expires_in: number;
  access_token: string;
  expires_in: number;
  scope: string;
  not_before_policy: number;
}

interface QPayInvoiceRequest {
  invoice_code: string;
  sender_invoice_no: string;
  sender_branch_code?: string;
  invoice_receiver_code: string;
  invoice_description: string;
  amount: number;
  callback_url: string;
}

export interface QPayInvoiceResponse {
  id: string;
  invoice_id: string;
  qr_image: string;
  qPay_shortUrl: string;
  urls: { name: string; description: string; link: string }[];
  sender_invoice_no: string;
  invoice_receiver_code: string;
  invoice_description: string;
  amount: number;
  status: string;
}

interface QPayInvoiceStatus {
  invoice_id: string;
  sender_invoice_no: string;
  amount: number;
  status: "PAID" | "UNPAID" | "PENDING" | string;
  paid_amount: number;
  paid_date: string | null;
}

let cachedToken: string | null = null;
let tokenExpiry: number = 0;

async function getConfig(): Promise<QPayConfig> {
  // Try environment variables first, then fall back to site.json
  const username = process.env.QPAY_USERNAME || "";
  const password = process.env.QPAY_PASSWORD || "";
  const invoiceCode = process.env.QPAY_INVOICE_CODE || "CROCS_MONGOLIA_INV";

  if (username && password) {
    return { username, password, invoiceCode };
  }

  // Fall back to site.json config
  try {
    const { readFile } = await import("node:fs/promises");
    const cfg = JSON.parse(await readFile("site.json", "utf8")) as {
      qpay?: QPayConfig;
    };
    if (cfg.qpay?.username && cfg.qpay?.password) {
      return {
        username: cfg.qpay.username,
        password: cfg.qpay.password,
        invoiceCode: cfg.qpay.invoiceCode || invoiceCode,
      };
    }
  } catch {
    // site.json not available or invalid
  }

  return { username, password, invoiceCode };
}

/**
 * Obtain a Bearer token from QPay using Basic auth credentials.
 */
async function getAccessToken(): Promise<string> {
  // Return cached token if still valid (with 60s buffer)
  if (cachedToken && Date.now() < tokenExpiry - 60_000) {
    return cachedToken;
  }

  const config = await getConfig();

  if (!config.username || !config.password) {
    throw new Error(
      "QPay тохиргоо дутуу байна. QPAY_USERNAME болон QPAY_PASSWORD-г тохируулна уу."
    );
  }

  const credentials = Buffer.from(
    `${config.username}:${config.password}`
  ).toString("base64");

  const response = await fetch(`${QPAY_BASE_URL}/v2/auth/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`QPay токен авахад алдаа гарлаа (${response.status}): ${body}`);
  }

  const data = (await response.json()) as QPayTokenResponse;
  cachedToken = data.access_token;
  tokenExpiry = Date.now() + data.expires_in * 1000;

  return cachedToken;
}

/**
 * Create a QPay invoice for the given order details.
 * Returns the invoice response including payment URLs.
 */
export async function createQPayInvoice(
  params: Omit<QPayInvoiceRequest, "invoice_code" | "sender_branch_code">
): Promise<QPayInvoiceResponse> {
  const config = await getConfig();
  const token = await getAccessToken();

  const payload: QPayInvoiceRequest = {
    invoice_code: config.invoiceCode,
    sender_invoice_no: params.sender_invoice_no,
    invoice_receiver_code: params.invoice_receiver_code,
    invoice_description: params.invoice_description,
    amount: params.amount,
    callback_url: params.callback_url,
  };

  const response = await fetch(`${QPAY_BASE_URL}/v2/invoice`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(
      `QPay нэхэмжлэх үүсгэхэд алдаа гарлаа (${response.status}): ${body}`
    );
  }

  return (await response.json()) as QPayInvoiceResponse;
}

/**
 * Check the payment status of a QPay invoice.
 */
export async function checkQPayInvoice(
  invoiceId: string
): Promise<QPayInvoiceStatus> {
  const token = await getAccessToken();

  const response = await fetch(`${QPAY_BASE_URL}/v2/invoice/${invoiceId}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(
      `QPay төлөв шалгахад алдаа гарлаа (${response.status}): ${body}`
    );
  }

  return (await response.json()) as QPayInvoiceStatus;
}
