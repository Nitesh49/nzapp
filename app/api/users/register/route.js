import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Register from "@/models/Register";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
      console.log("before body");
    await dbConnect();

    const body = await req.json();
    const { username, email, password } = body;
    console.log("body", body);

    if (!username || !email || !password) {
      return NextResponse.json(
        { status: "error", message: "Username, email, and password are required" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await Register.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { status: "error", message: "User already exists" },
        { status: 409 }
      );
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await Register.create({
      userName: username,
      email,
      password: hashedPassword,
    });

    return NextResponse.json(
      { status: "success", data: { id: newUser._id, name: newUser.name, email: newUser.email } },
      { status: 201 }
    );
  } catch (error) {
      console.log(error);

    return NextResponse.json(
      { status: "error", message: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
