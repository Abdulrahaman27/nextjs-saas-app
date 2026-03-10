import {cookies} from "next/headers";
import  jwt from "jsonwebtoken";
import { redirect } from "next/navigation";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

async function logout(){
    "use server";
    const cookieStore = await cookies();
    cookieStore.delete("token");
    redirect("/login");
}

export default function Dashboard() {
        return (
            <div style={{padding: "40px"}}>
                <h1>Welcome to the Dashboard!</h1>
                <p> You are logged in!</p>

                <form action={logout}>
                    <button type="submit">Logout</button>
                </form>
            </div>
        );
    } catch (error) {
        redirect("/login");
}