import { validateProduct, ProductFormValues } from "../utils/validation";

describe("validateProduct", () => {
  const validProduct: ProductFormValues = {
    id: "PRD100",
    name: "Fondo de inversión",
    description: "Este producto ofrece crecimiento estable en el mediano plazo.",
    logo: "https://example.com/logo.png",
    date_release: new Date().toISOString().slice(0, 10),
    date_revision: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().slice(0, 10),
  };

  test("devuelve errores cuando faltan campos obligatorios", async () => {
    const errors = await validateProduct(
      {
        id: "",
        name: "",
        description: "",
        logo: "",
        date_release: "",
        date_revision: "",
      },
      async () => false
    );

    expect(errors.id).toBe("Requerido");
    expect(errors.name).toBe("Requerido");
    expect(errors.description).toBe("Requerido");
    expect(errors.logo).toBe("Requerido");
    expect(errors.date_release).toBe("Requerido");
    expect(errors.date_revision).toBe("Requerida");
  });

  test("valida tamaños mínimos y máximos", async () => {
    const errors = await validateProduct(
      {
        ...validProduct,
        id: "AB",
        name: "Abc",
        description: "Muy corto",
      },
      async () => false
    );

    expect(errors.id).toBe("ID debe tener entre 3 y 10 caracteres");
    expect(errors.name).toBe("Nombre debe tener entre 5 y 100 caracteres");
    expect(errors.description).toBe("Descripción debe tener entre 10 y 200 caracteres");
  });

  test("detecta ID duplicado al crear nuevo producto", async () => {
    const errors = await validateProduct(validProduct, async () => true);
    expect(errors.id).toBe("ID ya existe");
  });

  test("permite editar sin marcar el ID existente como duplicado", async () => {
    const errors = await validateProduct(validProduct, async () => true, validProduct.id);
    expect(errors.id).toBeUndefined();
  });

  test("valida fecha de liberación mayor o igual a hoy y revisión un año después", async () => {
    const today = new Date();
    const releaseDate = new Date(today);
    releaseDate.setDate(today.getDate() - 1);

    const errors = await validateProduct(
      {
        ...validProduct,
        date_release: releaseDate.toISOString().slice(0, 10),
        date_revision: new Date(new Date(releaseDate).setFullYear(releaseDate.getFullYear() + 1)).toISOString().slice(0, 10),
      },
      async () => false
    );

    expect(errors.date_release).toBe("Fecha debe ser hoy o después");
  });

  test("valida fecha de revisión exactamente un año después", async () => {
    const releaseDate = new Date();
    const wrongRevision = new Date(releaseDate);
    wrongRevision.setFullYear(wrongRevision.getFullYear() + 2);

    const errors = await validateProduct(
      {
        ...validProduct,
        date_release: releaseDate.toISOString().slice(0, 10),
        date_revision: wrongRevision.toISOString().slice(0, 10),
      },
      async () => false
    );

    expect(errors.date_revision).toBe("Debe ser exactamente un año después");
  });

  test("no devuelve errores para un producto válido", async () => {
    const errors = await validateProduct(validProduct, async () => false);
    expect(Object.keys(errors)).toHaveLength(0);
  });
});