"use client";

import { useState } from "react";

export default function SignupPage(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const res = await fetch("/api/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({name, email, password}),
        });

        const data = await res.json();

        if(res.ok){
            setMessage("Signup successful!");
        }else {
            setMessage(data.error || "Something went wrong");
        }
    };

    return (
        <div style={{padding: "40px"}}>
            <h1>Signup Page</h1>
            <form onSubmit={handleSubmit}>
                <div>
                 <input 
                 type="email"
                 placeholder="Email"
                 required
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
                 />
                </div>
                <div>
                    <input
  type="text"
  placeholder="Name"
  required
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
                </div>
                <div>
                <input 
                type="password" 
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />
                </div>

                <button type="submit">Create Account</button>
            </form>

            <p>{message}</p>
        </div>
    )
}