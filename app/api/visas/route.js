import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Visas from "@/models/Visas";
import bcrypt from "bcryptjs";

export const dynamic = 'force-dynamic';

export async function GET(req) {
    try {
        await dbConnect();

        const body = await req.json();
        console.log("body", req.query);

        // Find user by userName or email
        const visa = await Visas.findOne({ passportNumber }).lean();
        if (!visa) {
            return NextResponse.json(
                { status: "error", message: "Page Not Found" },
                { status: 401 }
            );
        }

        return NextResponse.json(
            { status: "success", message: "Success", registervisa: visa },
            { status: 200 }
        );

    } catch (error) {
        return NextResponse.json(
            { status: "error", message: error.message || "Something went wrong" },
            { status: 500 }
        );
    }
}
