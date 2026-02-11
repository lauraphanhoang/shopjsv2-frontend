"use client";

import { create } from "zustand";

import { TAuthUser } from "@/types";

type AuthState = {
  token: string | null;
  user: TAuthUser | null;
  login: (token: string, user: TAuthUser) => void;
  logout: () => void;
};

function getCookie(name: string) {
  if (typeof window === "undefined") return null;
  return (
    document.cookie
      .split("; ")
      .find((c) => c.startsWith(`${name}=`))
      ?.split("=")[1] || null
  );
}

export const useAuthStore = create<AuthState>((set) => {
  let token: string | null = null;
  let user: TAuthUser | null = null;

  if (typeof window !== "undefined") {
    token = getCookie("token");

    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        user = JSON.parse(userStr);
      } catch {}
    }

    const isAdminCookie = getCookie("isAdmin");
    if (isAdminCookie && (!user || typeof user.isAdmin === "undefined")) {
      user = { ...(user ?? { email: "" }), isAdmin: isAdminCookie === "1" };
    }
  }

  return {
    token,
    user,

    login: (token, user) => {
      const isAdmin = !!user.isAdmin;

      set({ token, user });

      document.cookie = `token=${token}; max-age=${14 * 24 * 60 * 60}; path=/`;
      document.cookie = `isAdmin=${isAdmin ? "1" : "0"}; max-age=${
        14 * 24 * 60 * 60
      }; path=/`;
      localStorage.setItem("user", JSON.stringify(user));
    },

    logout: () => {
      set({ token: null, user: null });

      document.cookie = "token=; max-age=0; path=/";
      document.cookie = "isAdmin=; max-age=0; path=/";
      localStorage.removeItem("user");
    },
  };
});
