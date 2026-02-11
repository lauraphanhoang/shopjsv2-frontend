"use client";

import { useCartStore } from "@/app/store/cartStore";

const CartCounter = () => {
  const items = useCartStore((state) => state.items);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="relative flex items-center">
      <svg
        className="h-6 w-6 text-slate-600 group-hover:text-slate-900 dark:text-white"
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

      <span className="ml-2 text-sm font-bold text-gray-900 dark:text-white">
        {totalAmount.toFixed(2)} €
      </span>

      {totalItems > 0 && (
        <span className="absolute -top-4 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white dark:text-white">
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </div>
  );
};

export default CartCounter;
