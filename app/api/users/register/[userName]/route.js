import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Register from "@/models/Register";

export const dynamic = 'force-dynamic';

export async function POST(req, { params }) {
  try {
    console.log("userNameee", req);
    await dbConnect(); // connect to MongoDB

    console.log("userName", params);
    const { userName } = params;

    console.log("userName",userName, params);
    // Find the user by userName
    const registerUser = await Register.findOne({ username: userName }).lean();
    console.log("userName", userName);

    if (!registerUser) {
      return NextResponse.json(
        { message: 'Page Not Found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Success", registerUser },
      { status: 200 }
    );

  } catch (error) {
      console.log(error);

    return NextResponse.json(
      { message: 'Record Not Found!', error: error.message || error },
      { status: 500 }
    );
  }
}
