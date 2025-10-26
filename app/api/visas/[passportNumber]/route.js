import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Visas from "@/models/Visas";
import bcrypt from "bcryptjs";

export const dynamic = 'force-dynamic';

export async function GET(req, { params }) {
    try {
        await dbConnect();

        const { passportNumber } = params; // <-- read the param
        console.log("passportNumber:", passportNumber);

        // Find user by userName or email
        const visa = await Visas.findOne({ passportNumber }).lean();
        console.log(visa);

        if (!visa) {
            return NextResponse.json(
                { status: "error", message: "Page Not Found" },
                { status: 401 }
            );
        }

        return NextResponse.json(
            { status: "success", message: "Success", user: visa },
            { status: 200 }
        );

    } catch (error) {
        console.log(error);

        return NextResponse.json(
            { status: "error", message: error.message || "Something went wrong" },
            { status: 500 }
        );
    }
}
