import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "../../../../lib/db";
import { User } from "../../../../models/Schemas";

interface RegisterBody {
  email?: string;
  password?: string;
  name?: string;
  githubUsername?: string;
}

export async function POST(request: NextRequest) {
  console.log("[AUTH:REGISTER] Registration attempt received.");

  try {
    await dbConnect();

    let body: RegisterBody;
    try {
      body = await request.json();
    } catch {
      console.log("[AUTH:REGISTER] Invalid JSON body.");
      return NextResponse.json(
        { error: "INVALID_REQUEST_BODY", message: "Request body must be valid JSON." },
        { status: 400 },
      );
    }

    const { email, password, name, githubUsername } = body;

    // Validate required fields
    const missingFields: string[] = [];
    if (!email || typeof email !== "string") missingFields.push("email");
    if (!password || typeof password !== "string") missingFields.push("password");
    if (!name || typeof name !== "string") missingFields.push("name");
    if (!githubUsername || typeof githubUsername !== "string")
      missingFields.push("githubUsername");

    if (missingFields.length > 0) {
      console.log(
        `[AUTH:REGISTER] Missing required fields: ${missingFields.join(", ")}`,
      );
      return NextResponse.json(
        {
          error: "VALIDATION_ERROR",
          message: `REQUIRED FIELDS MISSING: ${missingFields.join(", ").toUpperCase()}`,
        },
        { status: 400 },
      );
    }

    // Check for existing user
    const existingUser = await User.findOne({ email: email!.toLowerCase().trim() });
    if (existingUser) {
      console.log(`[AUTH:REGISTER] Duplicate registration attempt for: ${email}`);
      return NextResponse.json(
        {
          error: "CONFLICT",
          message: "AN ACCOUNT WITH THIS EMAIL ALREADY EXISTS.",
        },
        { status: 409 },
      );
    }

    // Hash password with bcryptjs (salt rounds: 10)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password!, salt);
    console.log("[AUTH:REGISTER] Password hashed successfully.");

    // Create user
    const user = await User.create({
      email: email!.toLowerCase().trim(),
      password: hashedPassword,
      name: name!.trim(),
      githubUsername: githubUsername!.trim(),
      role: "UNASSIGNED",
    });

    console.log(`[AUTH:REGISTER] User created successfully: ${user._id}`);

    return NextResponse.json(
      {
        success: true,
        user: {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          githubUsername: user.githubUsername,
          role: user.role,
        },
      },
      { status: 201 },
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "UNKNOWN ERROR";
    console.error("[AUTH:REGISTER] Unhandled error:", message);
    return NextResponse.json(
      {
        error: "INTERNAL_SERVER_ERROR",
        message: "A SYSTEM ERROR OCCURRED. PLEASE TRY AGAIN LATER.",
      },
      { status: 500 },
    );
  }
}
