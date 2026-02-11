"use client";

import { useMemo, useState } from "react";
import { TProduct } from "@/types";
import ProductList from "@/components/ProductsList";
import SearchBar from "@/components/SearchBar";

export default function ProductsClient({
  initialProducts,
}: {
  initialProducts: TProduct[];
}) {
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    if (!Array.isArray(initialProducts)) return [];

    const q = query.trim().toLowerCase();
    if (q === "") return initialProducts;

    return initialProducts.filter((p) => p.title?.toLowerCase().includes(q));
  }, [query, initialProducts]);

  return (
    <div className="mx-auto max-w-6xl py-8">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-3xl font-bold">Nos produits</h1>
      </div>

      <div className="mb-6">
        <SearchBar onSearch={setQuery} />
      </div>

      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductList key={product._id} product={product} />
        ))}
      </ul>
    </div>
  );
}
