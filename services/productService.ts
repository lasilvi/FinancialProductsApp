import { Product, ProductFormValues } from "@/types/product";

// =========================
// CONFIGURACIÓN DE HOST
// =========================

// IP de tu backend en red local (AJUSTA SOLO ESTA EN DEV)
const DEV_HOST = "http://192.168.78.168:3002";

// Backend en producción (cuando despliegues)
const PROD_HOST = "https://api.tu-dominio.com";

// Selección de entorno
const HOST = __DEV__ ? DEV_HOST : PROD_HOST;

const BASE_URL = `${HOST}/bp/products`;

// =========================
// LOGS
// =========================
const logRequest = (method: string, url: string, body?: unknown) => {
  console.log("[API]", method, url);
  if (body) console.log("[API] request body:", body);
  console.log("[API] using host:", HOST);
};

// =========================
// MANEJO DE RESPUESTA
// =========================
const parseResponse = async <T>(response: Response): Promise<T> => {
  const rawBody = await response.text();
  let jsonBody: any = null;

  try {
    jsonBody = rawBody ? JSON.parse(rawBody) : null;
  } catch {
    jsonBody = null;
  }

  if (!response.ok) {
    const message =
      jsonBody?.message || `Error de servidor ${response.status}`;
    throw new Error(message);
  }

  return jsonBody?.data ?? jsonBody;
};

// =========================
// SERVICE
// =========================
export const productService = {
  async getAll(): Promise<Product[]> {
    logRequest("GET", BASE_URL);
    const response = await fetch(BASE_URL);
    return parseResponse<Product[]>(response);
  },

  async create(product: ProductFormValues): Promise<Product> {
    logRequest("POST", BASE_URL, product);

    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });

    return parseResponse<Product>(response);
  },

  async update(id: string, product: ProductFormValues): Promise<Product> {
    const { id: _id, ...body } = product;
    const url = `${BASE_URL}/${id}`;

    logRequest("PUT", url, body);

    const response = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    return parseResponse<Product>(response);
  },

  async remove(id: string): Promise<void> {
    const url = `${BASE_URL}/${id}`;

    logRequest("DELETE", url);

    const response = await fetch(url, {
      method: "DELETE",
    });

    await parseResponse<void>(response);
  },

  async getById(id: string): Promise<Product> {
    const url = `${BASE_URL}/${id}`;

    logRequest("GET", url);

    const response = await fetch(url);
    return parseResponse<Product>(response);
  },

  async verifyId(id: string): Promise<boolean> {
    const url = `${BASE_URL}/verification/${id}`;

    logRequest("GET", url);

    const response = await fetch(url);
    return parseResponse<boolean>(response);
  },
};