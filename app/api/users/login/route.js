import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Register from "@/models/Register";
import bcrypt from "bcryptjs";

export const dynamic = 'force-dynamic';

export async function POST(req) {
    try {
        await dbConnect();

        const body = await req.json();
        console.log("body", body);

        const { userName, password } = body;

        if (!userName || !password) {
            return NextResponse.json(
                { status: "error", message: "userName and password are required" },
                { status: 400 }
            );
        }

        // Find user by userName or email
        const user = await Register.findOne({ userName }).lean();
        if (!user) {
            return NextResponse.json(
                { status: "error", message: "Page Not Found" },
                { status: 401 }
            );
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return NextResponse.json(
                { status: "error", message: "Page Not Found" },
                { status: 401 }
            );
        }

        // Optionally, you can remove password before sending response
        // delete user.password;

        return NextResponse.json(
            { status: "success", message: "Success", registerUser: user },
            { status: 200 }
        );

    } catch (error) {
        return NextResponse.json(
            { status: "error", message: error.message || "Something went wrong" },
            { status: 500 }
        );
    }
}
