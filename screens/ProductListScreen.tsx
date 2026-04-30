import React, { useState } from "react";
import { View, Text, TextInput, ScrollView, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { useRouter } from "expo-router";
import { useProducts } from "@/hooks/useProducts";
import { CustomButton } from "@/components/ui/CustomButton";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { Product } from "@/types/product";

export const ProductListScreen = () => {
  const router = useRouter();
  const { filteredProducts, loading, error, search, setSearch, refresh, removeProduct } = useProducts();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const openDetail = (product: Product) => {
    router.push(`/product/${product.id}`);
  };

  const openForm = (product?: Product) => {
    if (product) {
      router.push(`/form/${product.id}`);
    } else {
      router.push("/form");
    }
  };

  const confirmDelete = (product: Product) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  const handleDelete = async () => {
    if (!selectedProduct) return;
    try {
      await removeProduct(selectedProduct.id);
    } catch {
      // fallback simple alert in case de delete fails
      setModalVisible(false);
    }
    setModalVisible(false);
  };

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.brand}>BANCO</Text>
          <Text style={styles.subtitle}>Productos financieros</Text>
        </View>

        <View style={styles.searchWrapper}>
          <Text style={styles.searchLabel}>Buscar</Text>
          <View style={styles.searchInputWrapper}>
            <Text style={styles.searchIcon}>🔎</Text>
            <TextInput
              placeholder="Search..."
              value={search}
              onChangeText={setSearch}
              style={styles.searchInput}
              placeholderTextColor="#94a3b8"
            />
          </View>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.counter}>Mostrando {filteredProducts.length} productos</Text>
          <Text style={styles.pageInfo}>Página 3 de 10</Text>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        {loading ? <Text style={styles.infoText}>Cargando productos...</Text> : null}

        {filteredProducts.map((item) => (
          <TouchableOpacity key={item.id} onPress={() => openDetail(item)} style={styles.card} activeOpacity={0.85}>
            <View style={styles.cardRow}>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.cardSecondary}>ID: {item.id}</Text>
              </View>
              <View style={styles.cardActions}>
                <CustomButton title="Editar" variant="secondary" onPress={() => openForm(item)} style={styles.smallButton} />
                <CustomButton title="Eliminar" variant="danger" onPress={() => confirmDelete(item)} style={styles.smallButton} />
              </View>
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.footerSpacer} />
      </ScrollView>

      <TouchableOpacity style={styles.floatingButton} onPress={() => openForm()}>
        <Text style={styles.floatingIcon}>＋</Text>
        <Text style={styles.floatingLabel}>Agregar</Text>
      </TouchableOpacity>

      <ConfirmModal
        visible={modalVisible}
        title="Eliminar producto"
        message={`¿Estás seguro de eliminar el producto ${selectedProduct?.name ?? ""}?`}
        onConfirm={handleDelete}
        onCancel={() => setModalVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },
  container: {
    padding: 18,
    paddingBottom: 120,
  },
  header: {
    marginBottom: 20,
  },
  brand: {
    fontSize: 32,
    fontWeight: "800",
    color: "#0f172a",
  },
  subtitle: {
    marginTop: 6,
    fontSize: 16,
    color: "#475569",
  },
  searchWrapper: {
    marginBottom: 20,
  },
  searchLabel: {
    marginBottom: 10,
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
  },
  searchInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    shadowColor: "#0f172a",
    shadowOpacity: Platform.OS === "web" ? 0.05 : 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
  },
  searchIcon: {
    marginRight: 10,
    fontSize: 18,
    color: "#64748b",
  },
  searchInput: {
    flex: 1,
    height: 52,
    color: "#0f172a",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  counter: {
    color: "#334155",
    fontWeight: "600",
  },
  pageInfo: {
    color: "#64748b",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
    shadowColor: "#0f172a",
    shadowOpacity: Platform.OS === "web" ? 0.08 : 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardText: {
    flex: 1,
    paddingRight: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 6,
  },
  cardSecondary: {
    color: "#64748b",
    fontSize: 14,
  },
  cardActions: {
    flexDirection: "row",
  },
  smallButton: {
    minWidth: 88,
  },
  floatingButton: {
    position: "absolute",
    right: 18,
    bottom: 24,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2563eb",
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 14,
    shadowColor: "#0f172a",
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  floatingIcon: {
    color: "#fff",
    fontSize: 20,
    marginRight: 10,
  },
  floatingLabel: {
    color: "#fff",
    fontWeight: "700",
  },
  footerSpacer: {
    height: 100,
  },
  infoText: {
    marginBottom: 12,
    color: "#64748b",
  },
  errorText: {
    marginBottom: 12,
    color: "#dc2626",
    fontWeight: "700",
  },
});
