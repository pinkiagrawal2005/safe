
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_URL = process.env.NEST_API_URL || "http://localhost:3001";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    redirect("/login");
  }

  try {
    const response = await fetch(`${API_URL}/auth/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      redirect("/login");
    }
  } catch {
    redirect("/login");
  }

  return children;
}

