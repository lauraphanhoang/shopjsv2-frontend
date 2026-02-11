export const revalidate = 180;

import ProductsClient from "@/components/ProductsClient";
import { getProducts } from "@/lib/api/products";

export default async function ProductsPage() {
  const initialProducts = await getProducts();

  return <ProductsClient initialProducts={initialProducts} />;
}
