import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function PUT(
  _req: Request,
  ctx: { params: Promise<{ id: string }> },
) {
  const { id } = await ctx.params;

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const isAdmin = cookieStore.get("isAdmin")?.value === "1";

  if (!token) return new NextResponse("Unauthorized", { status: 401 });
  if (!isAdmin) return new NextResponse("Forbidden", { status: 403 });

  const API = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL;
  if (!API) return new NextResponse("API_URL missing", { status: 500 });

  const res = await fetch(`${API}/orders/mark-delivered/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const text = await res.text();
  return new NextResponse(text, { status: res.status });
}
