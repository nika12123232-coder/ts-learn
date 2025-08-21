import type { MetaResponse } from "../service.types";

export type Product = {
  id: number;
  name: string;
  date: string;
};

export type ProductForm = Omit<Product, "id">;
export type ProductUpdateForm = Partial<Product>;

export type ProductResponse = {
  meta: MetaResponse;
  items: Product[];
};
