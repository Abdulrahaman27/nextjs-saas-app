import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import {prisma} from "../../../lib/prisma";


export async function POST(req: Request){
    try {
        const body = await req.json();
        const {name, email, password} = body;

        if(!name || !email || !password){
            return NextResponse.json({error: "Missing required fields"}, {status: 400});
        }

        // check if user exists
        const existingUser = await prisma.user.findUnique({
            where: {email},
        });

        if(existingUser){
            return NextResponse.json({error: "Email already in use"}, {status: 400});
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // create user
        const user = await prisma.user.create({
            data: {name, email, password: hashedPassword},
        });

        return NextResponse.json({message: "User created successfully", user}, {status: 201});
    }catch (error) {
        console.error(error);
        return NextResponse.json({error: "Internal Server Error"}, {status: 500});
    }
}