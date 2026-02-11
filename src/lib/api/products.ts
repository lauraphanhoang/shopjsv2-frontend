import { apiGet, apiGetNoCache } from "./client";
import { TProduct } from "@/types";

export async function getProducts(search?: string): Promise<TProduct[]> {
  const endpoint = search
    ? `/products?search=${encodeURIComponent(search)}`
    : "/products";

  return apiGet<TProduct[]>(endpoint, 3);
}

export async function getProductById(id: string): Promise<TProduct> {
  return apiGet<TProduct>(`/products/${id}`, 3);
}

export async function fetchProducts(search?: string): Promise<TProduct[]> {
  const endpoint = search
    ? `/products?search=${encodeURIComponent(search)}`
    : "/products";

  return apiGetNoCache<TProduct[]>(endpoint);
}

export async function fetchProductById(id: string): Promise<TProduct> {
  return apiGetNoCache<TProduct>(`/products/${id}`);
}
