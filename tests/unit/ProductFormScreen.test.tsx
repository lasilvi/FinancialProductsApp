import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { ProductFormScreen } from "../screens/ProductFormScreen";
import { productService } from "../services/productService";

jest.mock("../services/productService", () => ({
  productService: {
    verifyId: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  },
}));

describe("ProductFormScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (productService.verifyId as jest.Mock).mockResolvedValue(false);
  });

  test("muestra errores de validación y no envía el formulario", async () => {
    const screen = render(<ProductFormScreen />);

    fireEvent.press(screen.getByText("Guardar"));

    await waitFor(() => {
      expect(screen.getAllByText("Requerido").length).toBeGreaterThan(0);
    });

    expect(productService.create).not.toHaveBeenCalled();
    expect(productService.update).not.toHaveBeenCalled();
  });

  test("bloquea edición de ID cuando el producto ya existe", () => {
    const product = { id: "PRD1", name: "Test", description: "Test desc", logo: "logo.png", date_release: "2026-01-01", date_revision: "2027-01-01" };
    const screen = render(<ProductFormScreen product={product} />);

    const idInput = screen.getByPlaceholderText("ID");
    expect(idInput.props.editable).toBe(false);
  });
});
