import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dbConnect from "../../../../lib/db";
import { User } from "../../../../models/Schemas";

const JWT_SECRET: string = process.env.JWT_SECRET ?? "";
if (!JWT_SECRET) {
  throw new Error(
    "Missing JWT_SECRET environment variable. Set it in your .env.local file.",
  );
}

interface LoginBody {
  email?: string;
  password?: string;
}

export async function POST(request: NextRequest) {
  console.log("[AUTH:LOGIN] Login attempt received.");

  try {
    await dbConnect();

    let body: LoginBody;
    try {
      body = await request.json();
    } catch {
      console.log("[AUTH:LOGIN] Invalid JSON body.");
      return NextResponse.json(
        { error: "INVALID_REQUEST_BODY", message: "Request body must be valid JSON." },
        { status: 400 },
      );
    }

    const { email, password } = body;

    if (!email || !password) {
      console.log("[AUTH:LOGIN] Missing email or password.");
      return NextResponse.json(
        {
          error: "VALIDATION_ERROR",
          message: "EMAIL AND PASSWORD ARE REQUIRED.",
        },
        { status: 400 },
      );
    }

    // Find user with password field included (select: false by default)
    const user = await User.findOne({ email: email.toLowerCase().trim() }).select(
      "+password",
    );

    if (!user) {
      console.log(`[AUTH:LOGIN] No user found for email: ${email}`);
      return NextResponse.json(
        {
          error: "AUTHENTICATION_FAILED",
          message: "INVALID EMAIL OR PASSWORD.",
        },
        { status: 401 },
      );
    }

    // Compare passwords using bcryptjs
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log(`[AUTH:LOGIN] Password mismatch for user: ${user._id}`);
      return NextResponse.json(
        {
          error: "AUTHENTICATION_FAILED",
          message: "INVALID EMAIL OR PASSWORD.",
        },
        { status: 401 },
      );
    }

    // Generate JWT tracking user ID and current team ID
    const tokenPayload = {
      userId: user._id.toString(),
      teamId: user.teamId?.toString() ?? null,
    };

    const token = jwt.sign(tokenPayload, JWT_SECRET, {
      expiresIn: "7d",
    });

    console.log(`[AUTH:LOGIN] Login successful for user: ${user._id}`);

    // Build response with HTTP-only, SameSite=Strict session cookie
    const response = NextResponse.json(
      {
        success: true,
        user: {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          githubUsername: user.githubUsername,
          role: user.role,
          teamId: user.teamId?.toString() ?? null,
        },
      },
      { status: 200 },
    );

    response.cookies.set("session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "UNKNOWN ERROR";
    console.error("[AUTH:LOGIN] Unhandled error:", message);
    return NextResponse.json(
      {
        error: "INTERNAL_SERVER_ERROR",
        message: "A SYSTEM ERROR OCCURRED. PLEASE TRY AGAIN LATER.",
      },
      { status: 500 },
    );
  }
}
