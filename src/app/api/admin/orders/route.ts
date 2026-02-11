import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    const isAdmin = cookieStore.get("isAdmin")?.value === "1";

    if (!token) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!isAdmin) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const API = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL;
    if (!API) {
      return new NextResponse("API_URL missing", { status: 500 });
    }

    const res = await fetch(`${API}/orders`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 60 }, // cache admin 1 min
    });

    const text = await res.text();
    return new NextResponse(text, { status: res.status });
  } catch (err: unknown) {
    console.error(err);
    const message =
      err instanceof Error ? err.message : "Internal Server Error";
    return new NextResponse(message, { status: 500 });
  }
}
