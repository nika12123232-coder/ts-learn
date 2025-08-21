import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ProductService } from "./product.service";
import type { ProductForm } from "./product.types";
import type { SearchParams } from "../service.types";

export const useGetAllProduct = (params: SearchParams) => {
  return useQuery({
    queryKey: ["products", ...Object.values(params)],
    queryFn: () => ProductService.getAll(params),
  });
};

export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ProductForm) => ProductService.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });
};

export const useGetProductById = (id: string | number) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => ProductService.getById(id),
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => ProductService.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });
};
