import ProductInfos from "@/components/ProductInfos";
import { getProductById } from "@/lib/api/products";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ id: string }> };

const ProductDetails = async ({ params }: Props) => {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return <div>Produit introuvable</div>;
  }

  return <ProductInfos product={product} />;
};

export default ProductDetails;
