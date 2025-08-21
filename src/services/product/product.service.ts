import { $authHost, $host } from "@/api";
import type { SearchParams } from "../service.types";
import type { Product, ProductForm, ProductResponse } from "./product.types";

export const ProductService = {
  getAll: async (params?: SearchParams) => {
    const res = await $host.get<ProductResponse>(
      "https://75d7ad738c342e88.mokky.dev/goods",
      {
        params,
      }
    );
    return res.data;
  },
  create: async (formData: ProductForm) => {
    const res = await $authHost.post(
      "https://75d7ad738c342e88.mokky.dev/goods",
      formData
    );
    return res.data;
  },
  getById: async (id: string | number) => {
    const res = await $host.get<Product>(
      `https://75d7ad738c342e88.mokky.dev/goods/${id}`
    );
    return res.data;
  },
  delete: async (id: number) => {
    const res = await $authHost.delete(
      `https://75d7ad738c342e88.mokky.dev/goods/${id}`
    );
    return res.data;
  },
};
