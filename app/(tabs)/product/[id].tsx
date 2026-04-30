import React, { useEffect, useState } from "react";
import { ActivityIndicator, View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ProductDetailScreen } from "@/screens/ProductDetailScreen";
import { Product } from "@/types/product";
import { productService } from "@/services/productService";

const ProductDetailPage = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError("ID de producto no proporcionado");
      setLoading(false);
      return;
    }

    void (async () => {
      try {
        const result = await productService.getById(id);
        setProduct(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "No se pudo cargar el producto");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.loading}>
        <Text>{error}</Text>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.loading}>
        <Text>Producto no encontrado</Text>
      </View>
    );
  }

  return (
    <ProductDetailScreen
      product={product}
      onBack={() => router.back()}
      onEdit={() => router.push(`/form/${product.id}`)}
      onDelete={async () => {
        try {
          await productService.remove(product.id);
          router.back();
        } catch {
          // Noop, let user handle errors elsewhere
        }
      }}
    />
  );
};

export default ProductDetailPage;

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
});
