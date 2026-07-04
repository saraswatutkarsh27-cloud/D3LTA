import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/db";
import { Team, User } from "@/models/Schemas";

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("Missing JWT_SECRET environment variable.");
}

interface JoinTeamBody {
  inviteToken?: string;
}

function parseSessionToken(
  request: NextRequest,
): { userId: string; teamId: string | null } | null {
  const token = request.cookies.get("session")?.value;
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as {
      userId: string;
      teamId: string | null;
    };
    return decoded;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  console.log("[TEAM:JOIN] Join team attempt received.");

  try {
    await dbConnect();

    // Authenticate
    const session = parseSessionToken(request);
    if (!session) {
      console.log("[TEAM:JOIN] Unauthenticated request rejected.");
      return NextResponse.json(
        { error: "UNAUTHORIZED", message: "AUTHENTICATION REQUIRED. PLEASE LOG IN." },
        { status: 401 },
      );
    }

    // Check if user is already on a team
    const currentUser = await User.findById(session.userId);
    if (!currentUser) {
      return NextResponse.json(
        { error: "NOT_FOUND", message: "USER ACCOUNT NOT FOUND." },
        { status: 404 },
      );
    }

    if (currentUser.teamId) {
      console.log(`[TEAM:JOIN] User ${session.userId} is already on a team.`);
      return NextResponse.json(
        {
          error: "CONFLICT",
          message: "YOU ARE ALREADY ON A TEAM. LEAVE YOUR CURRENT TEAM FIRST.",
        },
        { status: 409 },
      );
    }

    // Parse body
    let body: JoinTeamBody;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "INVALID_REQUEST_BODY", message: "Request body must be valid JSON." },
        { status: 400 },
      );
    }

    const { inviteToken } = body;

    if (!inviteToken || typeof inviteToken !== "string") {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", message: "INVITE TOKEN IS REQUIRED." },
        { status: 400 },
      );
    }

    // Find team by invite token
    const team = await Team.findOne({ inviteToken: inviteToken.trim().toUpperCase() });
    if (!team) {
      console.log(`[TEAM:JOIN] Invalid invite token: ${inviteToken}`);
      return NextResponse.json(
        { error: "NOT_FOUND", message: "INVALID INVITE TOKEN. CHECK YOUR CODE AND TRY AGAIN." },
        { status: 404 },
      );
    }

    // Check member cap
    if (team.members.length >= 4) {
      console.log(`[TEAM:JOIN] Team ${team._id} is full.`);
      return NextResponse.json(
        { error: "TEAM_FULL", message: "TEAM SLOTS MAXED OUT." },
        { status: 400 },
      );
    }

    // Add user to team and update user record
    team.members.push(currentUser._id);
    await team.save();

    await User.findByIdAndUpdate(session.userId, {
      teamId: team._id,
      role: "MEMBER",
    });

    console.log(
      `[TEAM:JOIN] User ${session.userId} joined team ${team._id} successfully.`,
    );

    return NextResponse.json(
      {
        success: true,
        team: {
          id: team._id.toString(),
          name: team.name,
          track: team.track,
          memberCount: team.members.length,
        },
      },
      { status: 200 },
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "UNKNOWN ERROR";
    console.error("[TEAM:JOIN] Unhandled error:", message);
    return NextResponse.json(
      {
        error: "INTERNAL_SERVER_ERROR",
        message: "A SYSTEM ERROR OCCURRED. PLEASE TRY AGAIN LATER.",
      },
      { status: 500 },
    );
  }
}
