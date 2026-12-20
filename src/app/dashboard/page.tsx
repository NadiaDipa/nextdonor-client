import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";


export default async function DashboardPage() {
  // Check the session on the server
  const session = await auth.api.getSession({ headers: await headers() });

  // Not logged in: send to the login page
  if (!session) redirect("/login");

  return (
    <main className="p-8 space-y-2">
     
      <h1 className="text-2xl font-bold">Welcome, {session.user.name}</h1>
      <p>Email: {session.user.email}</p>
      <p>Role: {session.user.role}</p>
      <p>Blood group: {session.user.bloodGroup || "Not added yet"}</p>
    </main>
  );
}