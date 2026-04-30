import React, { useState } from "react";
import { View, Text, TextInput, ScrollView, Alert, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { productService } from "@/services/productService";
import { CustomButton } from "@/components/ui/CustomButton";
import { CustomInput } from "@/components/ui/CustomInput";
import { validateProduct, ProductFormValues } from "@/utils/validation";
import { Product } from "@/types/product";

type ProductFormScreenProps = {
  product?: Product;
};

export const ProductFormScreen = ({ product }: ProductFormScreenProps) => {
  const router = useRouter();
  const productData = product;
  const [form, setForm] = useState<ProductFormValues>({
    id: product?.id ?? "",
    name: product?.name ?? "",
    credit_card: product?.credit_card ?? "",
    description: product?.description ?? "",
    logo: product?.logo ?? "",
    date_release: product?.date_release ?? "",
    date_revision: product?.date_revision ?? "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (key: keyof ProductFormValues, value: string) => {
    setForm({ ...form, [key]: value });
  };

  const resetForm = () => {
    setForm({ id: "", name: "", credit_card: "", description: "", logo: "", date_release: "", date_revision: "" });
    setErrors({});
  };

  const handleSubmit = async () => {
    const validation = await validateProduct(form, productService.verifyId, productData?.id);
    setErrors(validation);

    if (Object.keys(validation).length > 0) return;

    try {
      if (productData) {
        await productService.update(productData.id, form);
      } else {
        await productService.create(form);
      }
      router.back();
    } catch {
      Alert.alert("Error", "No se pudo guardar el producto.");
    }
  };

  const handleDelete = () => {
    if (!productData) return;
    Alert.alert("Eliminar producto", "¿Estás seguro de eliminar este producto?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          try {
            await productService.remove(productData.id);
            router.back();
          } catch {
            Alert.alert("Error", "No se pudo eliminar el producto.");
          }
        },
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Formulario de Registro</Text>
      <Text style={styles.subtitle}>{productData ? "Editar producto existente" : "Registrar nuevo producto"}</Text>

      <CustomInput placeholder="ID" value={form.id} disabled={!!productData} onChangeText={(value) => handleChange("id", value)} error={errors.id ? "ID no válido" : undefined} />
      <CustomInput placeholder="Nombre" value={form.name} onChangeText={(value) => handleChange("name", value)} error={errors.name} />
      <CustomInput placeholder="Tarjeta Crédito" value={form.credit_card ?? ""} onChangeText={(value) => handleChange("credit_card", value)} error={errors.credit_card} />
      <CustomInput placeholder="Descripción" value={form.description} onChangeText={(value) => handleChange("description", value)} error={errors.description ? "Este campo es requerido!" : undefined} />
      <CustomInput placeholder="Logo" value={form.logo} onChangeText={(value) => handleChange("logo", value)} error={errors.logo ? "Este campo es requerido!" : undefined} />

      <View style={styles.sideBySide}>
        <View style={styles.halfField}>
          <Text style={styles.label}>Fecha Liberación</Text>
          <TextInput
            value={form.date_release}
            onChangeText={(value) => handleChange("date_release", value)}
            placeholder="22/02/2023"
            style={[styles.input, errors.date_release ? styles.inputError : null]}
            placeholderTextColor="#94a3b8"
          />
          {errors.date_release ? <Text style={styles.errorText}>{errors.date_release}</Text> : null}
        </View>
        <View style={styles.halfField}>
          <Text style={styles.label}>Fecha Revisión</Text>
          <TextInput
            value={form.date_revision}
            onChangeText={(value) => handleChange("date_revision", value)}
            placeholder="22/02/2024"
            style={[styles.input, errors.date_revision ? styles.inputError : null]}
            placeholderTextColor="#94a3b8"
          />
          {errors.date_revision ? <Text style={styles.errorText}>{errors.date_revision}</Text> : null}
        </View>
      </View>

      <View style={styles.actions}>
        <CustomButton title="Enviar" onPress={handleSubmit} />
        <CustomButton title="Reiniciar" variant="secondary" onPress={resetForm} />
      </View>
      {productData ? <CustomButton title="Eliminar" variant="danger" onPress={handleDelete} style={styles.deleteButton} /> : null}
      <CustomButton title="Volver" variant="secondary" onPress={() => router.back()} style={styles.backButton} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 18,
    backgroundColor: "#f8fafc",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 6,
  },
  subtitle: {
    marginBottom: 24,
    color: "#475569",
    fontSize: 15,
  },
  sideBySide: {
    flexDirection: "row",
    marginBottom: 16,
  },
  halfField: {
    flex: 1,
  },
  label: {
    marginBottom: 8,
    fontWeight: "700",
    color: "#475569",
  },
  input: {
    width: "100%",
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    backgroundColor: "#ffffff",
  },
  inputError: {
    borderColor: "#dc2626",
  },
  errorText: {
    marginTop: 8,
    color: "#dc2626",
    fontWeight: "700",
  },
  actions: {
    marginTop: 24,
    flexDirection: "row",
  },
  deleteButton: {
    marginTop: 16,
  },
  backButton: {
    marginTop: 12,
  },
});
