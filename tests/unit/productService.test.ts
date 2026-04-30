import { productService } from "../services/productService";

describe("productService", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    global.fetch = originalFetch;
    jest.resetAllMocks();
  });

  test("getAll devuelve datos cuando la respuesta es correcta", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true, text: async () => JSON.stringify([{ id: "P1" }]) });

    const result = await productService.getAll();

    expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining("/bp/products"));
    expect(result).toEqual([{ id: "P1" }]);
  });

  test("create envía POST y devuelve el producto creado", async () => {
    const product = { id: "P2" };
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true, text: async () => JSON.stringify(product) });

    const result = await productService.create(product as any);

    expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining("/bp/products"), expect.objectContaining({ method: "POST" }));
    expect(result).toEqual(product);
  });

  test("update envía PUT correctamente", async () => {
    const product = { id: "P2" };
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true, text: async () => JSON.stringify(product) });

    const result = await productService.update("P2", product as any);

    expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining("/bp/products/P2"), expect.objectContaining({ method: "PUT" }));
    expect(result).toEqual(product);
  });

  test("remove lanza error cuando la respuesta no es ok", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: false, text: async () => JSON.stringify({ message: "Error al eliminar" }) });

    await expect(productService.remove("P3")).rejects.toThrow("Error al eliminar");
  });

  test("verifyId solicita la verificación de ID", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true, text: async () => JSON.stringify(true) });

    const result = await productService.verifyId("P4");

    expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining("/bp/products/verification/P4"));
    expect(result).toBe(true);
  });
});
