import React from "react";
import { View, Text, ScrollView, StyleSheet, Image } from "react-native";
import { CustomButton } from "@/components/ui/CustomButton";
import { Product } from "@/types/product";

type ProductDetailScreenProps = {
  product: Product;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export const ProductDetailScreen = ({ product, onBack, onEdit, onDelete }: ProductDetailScreenProps) => (
  <ScrollView contentContainerStyle={styles.container}>
    <View style={styles.headerSection}>
      <Text style={styles.title}>Información del producto</Text>
      <Text style={styles.subtitle}>ID: {product.id}</Text>
    </View>

    <View style={styles.card}>
      <View style={styles.logoBox}>
        <Text style={styles.logoText}>Logo</Text>
      </View>
      <View style={styles.row}> 
        <Text style={styles.label}>Información extra</Text>
        <Text style={styles.value}>ID interno: {product.id}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Nombre</Text>
        <Text style={styles.value}>{product.name}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Descripción</Text>
        <Text style={styles.value}>{product.description}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Fecha liberación</Text>
        <Text style={styles.value}>{product.date_release}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Fecha revisión</Text>
        <Text style={styles.value}>{product.date_revision}</Text>
      </View>
    </View>

    <View style={styles.actions}>
      <CustomButton title="Editar" onPress={onEdit} style={styles.actionButton} />
      <CustomButton title="Eliminar" variant="danger" onPress={onDelete} style={styles.actionButton} />
    </View>

    <CustomButton title="Volver" variant="secondary" onPress={onBack} style={styles.backButton} />
  </ScrollView>
);

const styles = StyleSheet.create({
  container: {
    padding: 18,
    backgroundColor: "#f8fafc",
  },
  headerSection: {
    marginBottom: 18,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 6,
  },
  subtitle: {
    color: "#475569",
    fontSize: 15,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 22,
    shadowColor: "#0f172a",
    shadowOpacity: 0.1,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
    marginBottom: 24,
  },
  logoBox: {
    height: 120,
    borderRadius: 20,
    backgroundColor: "#e2e8f0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  logoText: {
    color: "#475569",
    fontSize: 16,
    fontWeight: "700",
  },
  row: {
    marginBottom: 16,
  },
  label: {
    color: "#94a3b8",
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 6,
  },
  value: {
    color: "#0f172a",
    fontSize: 16,
    lineHeight: 24,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
  },
  backButton: {
    alignSelf: "stretch",
  },
});
