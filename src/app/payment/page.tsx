import PaymentClient from "@/components/PaymentClient";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function PaymentPage() {
  const token = (await cookies()).get("token")?.value;

  if (!token) redirect("/users/login");

  return <PaymentClient />;
}
