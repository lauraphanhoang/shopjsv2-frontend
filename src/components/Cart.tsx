"use client";

import { useCartStore } from "@/app/store/cartStore";
import Image from "next/image";
import Link from "next/link";

export default function Cart() {
  const { items, increaseQty, decreaseQty, removeFromCart, total } =
    useCartStore();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold">Mon panier</h1>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/60 bg-white/80 p-12 text-center shadow-sm backdrop-blur-sm">
          <div className="space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <svg
                className="h-8 w-8 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-700">
              Mon panier est vide
            </h3>
            <p className="text-slate-500">
              Ajoutez des produits pour commencer vos achats
            </p>
            <Link
              href="/products"
              className="inline-block rounded-xl bg-black px-6 py-3 font-medium text-white shadow-md transition-all hover:scale-105"
            >
              Découvrir nos produits
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200/60 bg-white p-4 shadow-sm transition hover:border-slate-300"
                >
                  <div className="flex flex-1 items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-slate-50">
                      <Image
                        src={item.image ?? ""}
                        alt={item.name}
                        width={48}
                        height={48}
                        className="object-contain"
                      />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">
                        {item.name}
                      </h3>
                      <p className="font-medium text-slate-700">
                        {item.price.toFixed(2)} €
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="h-8 w-8 rounded-lg border text-slate-600 hover:bg-slate-50"
                      >
                        –
                      </button>
                      <span className="w-8 text-center font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => increaseQty(item.id)}
                        className="h-8 w-8 rounded-lg border text-slate-600 hover:bg-slate-50"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-600"
                      title="Supprimer"
                    >
                      🗑️
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="h-fit rounded-2xl border border-slate-200/60 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h2 className="mb-6 text-2xl font-bold">Récapitulatif</h2>

            <div className="mb-6 flex items-center justify-between text-lg">
              <span>Total</span>
              <span className="font-bold">{total().toFixed(2)} €</span>
            </div>

            <Link
              href="/payment"
              className="mb-4 block w-full rounded-xl bg-black px-6 py-4 text-center text-lg font-semibold text-white transition hover:scale-105"
            >
              Passer au paiement
            </Link>

            <Link
              href="/products"
              className="block w-full rounded-xl border px-6 py-3 text-center font-medium text-slate-700 hover:bg-slate-50"
            >
              Continuer les achats
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
