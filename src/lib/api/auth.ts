const API = process.env.NEXT_PUBLIC_API_URL;

import { TSignupForm, TLoginForm } from "@/types";

export async function signup(input: TSignupForm) {
  try {
    const res = await fetch(`${API}/user/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    if (res.status === 409) {
      return { success: false, error: "Email ou username déjà utilisé" };
    }

    if (!res.ok) {
      const text = await res.text();
      return { success: false, error: text || "Erreur serveur" };
    }

    const data = await res.json();
    return { success: true, data };
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Une erreur est survenue",
    };
  }
}

export async function login(input: TLoginForm) {
  try {
    const res = await fetch(`${API}/user/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    if (res.status === 401) {
      return { success: false, error: "Email ou mot de passe incorrect" };
    }

    if (!res.ok) {
      const text = await res.text();
      return { success: false, error: text || "Erreur serveur" };
    }

    const data = await res.json();
    return { success: true, data };
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Une erreur est survenue",
    };
  }
}
