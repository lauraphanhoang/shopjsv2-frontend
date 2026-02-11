const API = process.env.NEXT_PUBLIC_API_URL;

export async function apiGet<T>(path: string, revalidate?: number): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    next: revalidate ? { revalidate: revalidate * 60 } : undefined,
  });

  if (!res.ok) throw new Error("API error");
  return res.json();
}

export async function apiGetNoCache<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, { cache: "no-store" });
  if (!res.ok) throw new Error("API error");
  return res.json();
}

export async function apiPost<T>(path: string, body?: any, token?: string) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) throw new Error("API error");
  return res.json();
}
