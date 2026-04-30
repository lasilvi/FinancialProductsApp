import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { ProductFormScreen } from "@/screens/ProductFormScreen";
import { ProductListScreen } from "@/screens/ProductListScreen";
import { Product } from "@/types/product";

type NavigationProps = {
  navigate: (screen: "List" | "Form", params?: { product?: Product }) => void;
  goBack: () => void;
};

type ScreenState =
  | { name: "List" }
  | { name: "Form"; product?: Product };

export const AppNavigator = () => {
  const [screen, setScreen] = useState<ScreenState>({ name: "List" });

  const navigation: NavigationProps = {
    navigate: (name, params) => {
      if (name === "List") {
        setScreen({ name: "List" });
      } else {
        setScreen({ name: "Form", product: params?.product });
      }
    },
    goBack: () => setScreen({ name: "List" }),
  };

  return (
    <View style={styles.container}>
      {screen.name === "List" ? (
        <ProductListScreen navigation={navigation} />
      ) : (
        <ProductFormScreen route={{ params: { product: screen.product } }} navigation={navigation} />
      )}
    </View>
  );
};

export default AppNavigator;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
