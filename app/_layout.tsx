import React from "react";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function Layout() {
  return <Stack screenOptions={{ headerShown: false, contentStyle: styles.content }} />;
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
});
