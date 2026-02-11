"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import CartCounter from "./CartCounter";
import { useAuthStore } from "@/app/store/authStore";
import { FaRegLemon } from "react-icons/fa";

export default function Header() {
  const router = useRouter();
  const { token, user, logout } = useAuthStore();

  const isLoggedIn = !!token;
  const isAdmin = user?.isAdmin || false;

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <header className="border-stone sticky top-0 z-50 w-full bg-zinc-50 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <FaRegLemon />
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                LemonJS
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/products"
              className="text-lg font-bold text-slate-900 transition hover:text-black dark:text-white dark:hover:text-gray-300"
            >
              Produits
            </Link>

            {!isLoggedIn ? (
              <>
                <Link
                  href="/users/login"
                  className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:text-gray-200 dark:hover:bg-zinc-800"
                >
                  Connexion
                </Link>

                <Link
                  href="/users/signup"
                  className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white transition hover:scale-105 dark:bg-white dark:text-black"
                >
                  S&apos;inscrire
                </Link>
              </>
            ) : (
              <>
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Admin
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white transition hover:scale-105"
                >
                  Déconnexion
                </button>
              </>
            )}
            <Link href="/cart" className="group relative">
              <div className="flex items-center gap-2 rounded-xl p-2 transition hover:bg-slate-50">
                <CartCounter />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
