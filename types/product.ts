export type Product = {
  id: string;
  name: string;
  credit_card?: string;
  description: string;
  logo: string;
  date_release: string;
  date_revision: string;
};

export type ProductFormValues = Product;