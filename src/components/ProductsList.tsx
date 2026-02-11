"use client";

import { TProduct } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/app/store/cartStore";

const ProductList = ({ product }: { product: TProduct }) => {
  const { items, addToCart, decreaseQty } = useCartStore();

  const qty = items.find((item) => item.id === product._id)?.quantity ?? 0;

  return (
    <li className="h-full px-4 sm:px-2">
      <Link
        href={`/products/${product._id}`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
      >
        <div className="flex flex-1 flex-col justify-between p-5">
          <div className="space-y-2">
            {/* marque */}
            {product.brand && (
              <p className="text-xs tracking-wide text-slate-400 uppercase">
                {product.brand}
              </p>
            )}
            {/* image */}
            <div className="relative aspect-square p-4">
              <Image
                src={product.images[0]}
                alt={product.title}
                fill
                className="object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* titre */}
            <h3 className="line-clamp-2 text-sm font-semibold text-slate-900">
              {product.title}
            </h3>

            {/* description */}
            {product.description && (
              <p className="line-clamp-2 text-xs text-slate-500">
                {product.description}
              </p>
            )}
          </div>

          <div className="mt-4 space-y-3">
            {/* prix */}
            <span className="block text-lg font-bold">
              {product.price.toFixed(2)} €
            </span>

            {/* panier */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (qty > 0) decreaseQty(product._id);
                  }}
                  disabled={qty === 0}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 font-bold text-slate-700 disabled:opacity-40"
                >
                  −
                </button>

                <span className="w-6 text-center text-sm font-semibold">
                  {qty}
                </span>

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    addToCart({
                      id: product._id,
                      name: product.title,
                      price: product.price,
                      image: product.images?.[0],
                    });
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 font-bold text-slate-700"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </li>
  );
};

export default ProductList;
