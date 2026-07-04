import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import dbConnect from "@/lib/db";
import { Team, User } from "@/models/Schemas";

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("Missing JWT_SECRET environment variable.");
}

interface CreateTeamBody {
  name?: string;
  repoUrl?: string;
}

function generateInviteToken(): string {
  const randomBytes = crypto.randomBytes(3); // 3 bytes = 6 hex chars
  const hex = randomBytes.toString("hex").toUpperCase();
  return `D3LTA-${hex}`;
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
  console.log("[TEAM:CREATE] Team creation attempt received.");

  try {
    await dbConnect();

    // Authenticate
    const session = parseSessionToken(request);
    if (!session) {
      console.log("[TEAM:CREATE] Unauthenticated request rejected.");
      return NextResponse.json(
        { error: "UNAUTHORIZED", message: "AUTHENTICATION REQUIRED. PLEASE LOG IN." },
        { status: 401 },
      );
    }

    // Parse body
    let body: CreateTeamBody;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "INVALID_REQUEST_BODY", message: "Request body must be valid JSON." },
        { status: 400 },
      );
    }

    const { name, repoUrl } = body;

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", message: "TEAM NAME IS REQUIRED." },
        { status: 400 },
      );
    }

    if (!repoUrl || typeof repoUrl !== "string" || repoUrl.trim().length === 0) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", message: "REPOSITORY URL IS REQUIRED." },
        { status: 400 },
      );
    }

    // Generate unique invite token
    const inviteToken = generateInviteToken();

    // Create team and update user in a transaction-like sequence
    const team = await Team.create({
      name: name.trim(),
      repoUrl: repoUrl.trim(),
      track: "Next.js Desktop App",
      inviteToken,
      members: [session.userId],
    });

    // Update the captain's user record
    await User.findByIdAndUpdate(session.userId, {
      teamId: team._id,
      role: "CAPTAIN",
    });

    console.log(
      `[TEAM:CREATE] Team created successfully: ${team._id} (token: ${inviteToken})`,
    );

    return NextResponse.json(
      {
        success: true,
        team: {
          id: team._id.toString(),
          name: team.name,
          repoUrl: team.repoUrl,
          track: team.track,
          inviteToken: team.inviteToken,
          memberCount: team.members.length,
        },
      },
      { status: 201 },
    );
  } catch (err: unknown) {
    // Handle duplicate team name gracefully
    if (
      err instanceof Error &&
      "code" in err &&
      (err as any).code === 11000
    ) {
      console.log("[TEAM:CREATE] Duplicate team name rejected.");
      return NextResponse.json(
        { error: "CONFLICT", message: "A TEAM WITH THIS NAME ALREADY EXISTS." },
        { status: 409 },
      );
    }

    const message = err instanceof Error ? err.message : "UNKNOWN ERROR";
    console.error("[TEAM:CREATE] Unhandled error:", message);
    return NextResponse.json(
      {
        error: "INTERNAL_SERVER_ERROR",
        message: "A SYSTEM ERROR OCCURRED. PLEASE TRY AGAIN LATER.",
      },
      { status: 500 },
    );
  }
}
