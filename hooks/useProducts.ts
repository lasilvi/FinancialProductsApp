import { useCallback, useEffect, useMemo, useState } from "react";
import { Product } from "@/types/product";
import { productService } from "@/services/productService";

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await productService.getAll();
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar productos");
    } finally {
      setLoading(false);
    }
  }, []);

  const removeProduct = useCallback(
    async (id: string) => {
      setLoading(true);
      setError(null);

      try {
        await productService.remove(id);
        await refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al eliminar producto");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [refresh]
  );

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const filteredProducts = useMemo(
    () => products.filter((product) => product.name.toLowerCase().includes(search.toLowerCase())),
    [products, search]
  );

  return {
    filteredProducts,
    loading,
    error,
    search,
    setSearch,
    refresh,
    removeProduct,
  };
};
