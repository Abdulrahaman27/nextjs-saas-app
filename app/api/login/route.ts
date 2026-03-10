"use server";
import { NextResponse } from "next/server";
import {prisma} from "../../../lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

export async function POST(req: Request){
    try {
        const {email, password} = await req.json();
        
        // find user by email
        const user = await prisma.user.findUnique({
            where: {email},
        });
        
        if(!user){
            return NextResponse.json({error: "Invalid email or password"}, {status: 401});
        }

        // compare password
        const isValid = await bcrypt.compare(password, user.password);
        if(!isValid){
            return NextResponse.json({error: "Invalid email or password"}, {status: 401});
        }

        // Generate JWT token
        const token = jwt.sign(
            {id: user.id, email: user.email},
            JWT_SECRET,
            {expiresIn: "7d"}
        );

        // Set JWT as HttpOnly cookie
        const response = NextResponse.json({ message: "Login successful"});
        response.cookies.set("token", token, {
            httpOnly: true,
            path: "/",
            maxAge: 7 * 24 * 60 * 60, // 7 days
        });
        return response;
    }catch (err) {
        console.error(err);
        return NextResponse.json({error: "Something went wrong"}, {status: 500});
    }
}