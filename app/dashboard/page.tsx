import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { redirect } from "next/navigation";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

export default async function Dashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  if (!token) {
    redirect("/login");
  }

  try {
    const user = jwt.verify(token.value, JWT_SECRET);

    return (
      <div style={{ padding: "40px" }}>
        <h1>Dashboard</h1>
        <p>You are logged in 🎉</p>
      </div>
    );
  } catch {
    redirect("/login");
  }
}