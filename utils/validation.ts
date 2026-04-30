export type { ProductFormValues } from "@/types/product";

import { ProductFormValues } from "@/types/product";

export const validateProduct = async (
  p: ProductFormValues,
  verifyId: (id: string) => Promise<boolean>,
  currentId?: string
) => {
  const errors: Record<string, string> = {};

  if (!p.id) {
    errors.id = "Requerido";
  } else if (p.id.length < 3 || p.id.length > 10) {
    errors.id = "ID debe tener entre 3 y 10 caracteres";
  } else if (p.id !== currentId && (await verifyId(p.id))) {
    errors.id = "ID ya existe";
  }

  if (!p.name) {
    errors.name = "Requerido";
  } else if (p.name.length < 5 || p.name.length > 100) {
    errors.name = "Nombre debe tener entre 5 y 100 caracteres";
  }

  if (!p.description) {
    errors.description = "Requerido";
  } else if (p.description.length < 10 || p.description.length > 200) {
    errors.description = "Descripción debe tener entre 10 y 200 caracteres";
  }

  if (!p.credit_card) {
    errors.credit_card = "Requerido";
  }

  if (!p.logo) {
    errors.logo = "Requerido";
  }

  const parseDate = (value: string) => {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!p.date_release) {
    errors.date_release = "Requerido";
  } else {
    const release = parseDate(p.date_release);
    if (Number.isNaN(release.getTime()) || release < today) {
      errors.date_release = "Fecha debe ser hoy o después";
    }
  }

  if (!p.date_revision) {
    errors.date_revision = "Requerida";
  } else if (p.date_release) {
    const release = parseDate(p.date_release);
    const revision = parseDate(p.date_revision);
    const expected = new Date(release);
    expected.setFullYear(expected.getFullYear() + 1);

    if (Number.isNaN(revision.getTime()) || revision.getTime() !== expected.getTime()) {
      errors.date_revision = "Debe ser exactamente un año después";
    }
  }

  return errors;
};