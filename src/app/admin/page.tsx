import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminOrders from "@/components/AdminOrders";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const isAdmin = cookieStore.get("isAdmin")?.value === "1";

  if (!token) {
    redirect("/users/login");
  }
  if (!isAdmin) {
    redirect("/");
  }

  return (
    <div className="mx-auto max-w-4xl space-y-4 p-6">
      <h1 className="text-2xl font-bold">Commandes</h1>
      <AdminOrders />
    </div>
  );
}
