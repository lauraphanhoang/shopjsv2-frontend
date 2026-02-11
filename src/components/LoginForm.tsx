"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useAuthStore } from "@/app/store/authStore";
import { login as loginApi } from "@/lib/api/auth";

const LoginForm = () => {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login: setAuth } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email")?.toString() || "";
    const password = formData.get("password")?.toString() || "";

    if (!email || !password) {
      setError("Veuillez remplir tous les champs");
      setIsPending(false);
      return;
    }

    try {
      const result = await loginApi({ email, password });

      if (result.success && result.data) {
        const { token, email: userEmail, admin } = result.data;

        setAuth(token, { email: userEmail || "", isAdmin: !!admin });

        document.cookie = `token=${token}; max-age=${14 * 24 * 60 * 60}; path=/`;
        document.cookie = `isAdmin=${admin ? "1" : "0"}; max-age=${
          14 * 24 * 60 * 60
        }; path=/`;

        router.push(admin ? "/admin" : "/products");
      } else {
        setError(result.error || "Email ou mot de passe invalide");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="container mx-auto max-w-md px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-2xl font-bold">
          Connectez-vous à votre compte
        </h1>
      </div>

      <div className="rounded-2xl border border-slate-200/60 bg-white/80 p-8 shadow-sm backdrop-blur-sm">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="votre@email.com"
              required
              className="w-full rounded-xl border px-4 py-3 dark:text-black"
            />
          </div>

          <div className="relative space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Mot de passe
            </label>

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="••••••••"
              required
              className="w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-3 pr-12 text-slate-900 placeholder-slate-500 transition-all duration-200 focus:border-transparent focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? (
                // œil ouvert pour mdp
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              ) : (
                // œil fermé pour mdp
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a10.05 10.05 0 012.396-3.91M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3l18 18"
                  />
                </svg>
              )}
            </button>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-xl bg-black px-6 py-3 text-white"
          >
            {isPending ? "Connexion..." : "Se connecter"}
          </button>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="text-center text-sm text-red-600">{error}</p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
