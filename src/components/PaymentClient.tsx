"use client";

import { useState } from "react";
import { useCartStore } from "@/app/store/cartStore";
import Link from "next/link";

export default function PaymentClient() {
  const items = useCartStore((s) => s.items);
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePayment = async () => {
    if (!address) return alert("Veuillez entrer votre adresse");
    if (items.length === 0) return;

    setLoading(true);

    try {
      const token = document.cookie
        .split("; ")
        .find((c) => c.startsWith("token="))
        ?.split("=")[1];

      if (!token) return alert("Utilisateur non authentifié");

      const payload = {
        products: items.map((i) => ({ product: i.id, quantity: i.quantity })),
        address,
        price: total,
      };

      const API = process.env.NEXT_PUBLIC_API_URL;
      const res = await fetch(`${API}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        useCartStore.getState().clearCart();
      } else {
        alert(data.message || "Erreur lors du paiement");
      }
    } catch (err) {
      console.error(err);
      alert("Erreur lors du paiement");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="mx-auto max-w-xl p-8 text-center">
        <h1 className="mb-4 text-2xl font-bold">Commande réussie !</h1>
        <p>Merci pour votre achat.</p>

        <Link
          href="/products"
          className="mt-4 inline-block rounded-xl bg-black px-6 py-3 text-center font-semibold text-white transition hover:cursor-pointer"
        >
          Continuer mes achats
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-6 p-8">
      <h1 className="text-2xl font-bold">Récapitulatif du panier</h1>

      {items.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id} className="flex justify-between">
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>{(item.price * item.quantity).toFixed(2)} €</span>
            </li>
          ))}
        </ul>
      )}

      <p className="text-right font-bold">Total : {total.toFixed(2)} €</p>

      <input
        type="text"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Adresse de livraison"
        className="w-full rounded border px-4 py-2"
      />

      <button
        onClick={handlePayment}
        disabled={loading || !address || items.length === 0}
        className="w-full rounded bg-gray-300 px-6 py-3 font-semibold transition hover:bg-black hover:text-white disabled:opacity-50"
      >
        {loading ? "Paiement en cours..." : "Payer"}
      </button>
    </div>
  );
}
