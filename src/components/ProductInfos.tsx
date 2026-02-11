"use client";
import Link from "next/link";
import { useCartStore } from "@/app/store/cartStore";
import { TProduct } from "@/types";
import Image from "next/image";
import { useState } from "react";

const ProductInfos = ({ product }: { product: TProduct }) => {
  const [qty, setQty] = useState(1);
  const [showAddedMessage, setShowAddedMessage] = useState(false);

  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart({
      id: product._id,
      name: product.title,
      price: product.price,
      image: product.images[0],
    });

    if (qty > 1) {
      for (let i = 1; i < qty; i++) {
        addToCart({
          id: product._id,
          name: product.title,
          price: product.price,
          image: product.images[0],
        });
      }
    }

    setShowAddedMessage(true);
    setTimeout(() => setShowAddedMessage(false), 3000);
  };

  const reviews = product.reviews || [];
  const reviewsCount = reviews.length;
  const averageRating =
    reviewsCount > 0
      ? reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviewsCount
      : product.rating || 0;

  const formatDate = (d: string | Date) => {
    try {
      return new Date(d).toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return "";
    }
  };

  const renderStars = (value: number) => {
    const rounded = Math.round(value);
    return (
      <div className="flex items-center gap-1" aria-label={`${rounded}/5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className={`${
              i < rounded ? "text-yellow-400" : "text-slate-300"
            } h-5 w-5`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.036a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118L10.95 13.98a1 1 0 00-1.175 0l-2.335 1.694c-.784.57-1.838-.197-1.539-1.118l1.07-3.293a1 1 0 00-.364-1.117L3.806 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <div className="mx-auto mt-10 max-w-4xl">
      <Link
        href="/products"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-black dark:text-white"
      >
        ← Retour aux produits
      </Link>

      <div className="bg-white/80 p-8 backdrop-blur-sm">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* image */}
          <div className="space-y-6">
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={product.images[0]}
                alt={product.title}
                fill
                className="object-contain p-8"
              />
            </div>
          </div>

          {/* infos produit */}
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-sm font-medium tracking-wide text-slate-500 uppercase">
                {product.brand}
              </p>
              <h1 className="text-2xl leading-tight font-bold text-slate-900">
                {product.title}
              </h1>
              <p className="text-md leading-relaxed text-slate-700">
                {product.description}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-baseline gap-3">
                <p className="text-xl font-bold dark:text-black">
                  {product.price.toFixed(2)} €
                </p>
              </div>
            </div>

            {/* sélecteur quantité */}
            <div className="flex items-center gap-6">
              <label className="text-sm font-medium text-slate-700">
                Quantité :
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="text-l flex h-8 w-10 items-center justify-center rounded-xl border border-slate-200 font-bold text-slate-600 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50"
                >
                  -
                </button>
                <span className="text-center text-sm font-semibold text-slate-900">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="text-l flex h-8 w-10 items-center justify-center rounded-xl border border-slate-200 font-bold text-slate-600 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={qty >= product.stock}
                >
                  +
                </button>
              </div>
              {/* stock disponible */}
              <div className="mt-2 inline-block rounded-xl bg-gray-200 px-3 py-1 text-sm text-black">
                {product.stock} {product.stock > 1 ? "produits" : "produit"} en
                stock
              </div>
            </div>

            {/* ajouter au panier */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`w-full rounded-2xl px-6 py-3 font-semibold text-white transition-all duration-300 dark:bg-white dark:text-black ${
                product.stock === 0
                  ? "cursor-not-allowed bg-gray-200"
                  : "bg-gray-300 hover:bg-black hover:text-white"
              }`}
            >
              {product.stock === 0 ? "Rupture de stock" : "Ajouter au panier"}
            </button>

            {/* message de confirmation */}
            {showAddedMessage && (
              <div className="border-black-200 mt-4 rounded-xl border bg-gray-50 p-4 text-center">
                <div className="flex items-center justify-center gap-2">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="font-medium">
                    {qty > 1
                      ? `${qty} produits ajoutés au panier !`
                      : "Produit ajouté au panier !"}
                  </span>
                </div>
                <a
                  href="/cart"
                  className="mt-2 inline-block text-sm underline hover:text-gray-700"
                >
                  Voir mon panier
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* avis clients */}
      {reviewsCount > 0 && (
        <div className="mt-8 rounded-xl border border-slate-200/60 bg-white/80 p-8 shadow-sm backdrop-blur-sm">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">Avis clients</h2>
            <div className="flex items-center gap-3">
              {renderStars(averageRating)}
              <span className="text-sm text-slate-600">
                {averageRating.toFixed(1)} / 5
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-sm text-slate-600">
                {reviewsCount} avis
              </span>
            </div>
          </div>

          <ul className="space-y-6">
            {reviews.map((r, idx) => (
              <li
                key={idx}
                className="rounded-xl border border-slate-200/60 bg-white p-6 transition-colors duration-200 hover:border-slate-300"
              >
                <div className="mb-2 flex items-center justify-between">
                  <div className="font-semibold text-slate-900">
                    {r.reviewerName || "Utilisateur"}
                  </div>
                  <div className="flex items-center gap-3">
                    {renderStars(r.rating)}
                    <span className="text-sm text-slate-500">
                      {formatDate(r.date)}
                    </span>
                  </div>
                </div>
                <p className="leading-relaxed text-slate-700">{r.comment}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ProductInfos;
