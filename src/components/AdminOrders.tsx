"use client";

import { useEffect, useState } from "react";
import { TOrder } from "@/types";

export default function AdminOrders() {
  const [orders, setOrders] = useState<TOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);

    const res = await fetch("/api/admin/orders");

    if (!res.ok) {
      const text = await res.text();
      setError(`Erreur ${res.status} : ${text}`);
      setLoading(false);
      return;
    }

    const data = await res.json();
    setOrders(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => {
    const fetchData = async () => {
      await fetchOrders();
    };

    fetchData();
  }, []);

  const markDelivered = async (id: string) => {
    if (!id) {
      alert("ID commande manquant");
      return;
    }

    setOrders((prev) =>
      prev.map((o) => (o._id === id ? { ...o, delivered: true } : o)),
    );

    const res = await fetch(`/api/admin/orders/${id}/delivered`, {
      method: "PUT",
    });

    if (!res.ok) {
      const text = await res.text();
      alert(`Erreur ${res.status} : ${text}`);
      fetchOrders();
    }
  };

  if (loading) return <p className="p-6">Chargement…</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;
  if (orders.length === 0) return <p className="p-6">Aucune commande</p>;

  return (
    <div className="mx-auto max-w-4xl space-y-4 p-6">
      {orders.map((order) => (
        <div
          key={order._id}
          className="flex items-center justify-between rounded-xl border p-4"
        >
          <div>
            <p className="font-semibold">
              Client : {order.owner?.username ?? order.owner?.email ?? "—"}
            </p>
            <p>Total : {order.price.toFixed(2)} €</p>
            <p>
              Statut de la commande :{" "}
              {order.delivered ? "Livrée" : "En préparation"}
            </p>
            <p className="text-sm text-slate-600">Adresse : {order.address}</p>
          </div>

          {!order.delivered && (
            <button
              onClick={() => markDelivered(order._id)}
              className="rounded-xl bg-gray-300 px-4 py-2 text-white hover:bg-black"
            >
              Marquer comme livrée
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
