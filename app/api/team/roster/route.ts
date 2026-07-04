import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/db";
import { Team, User } from "@/models/Schemas";

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("Missing JWT_SECRET environment variable.");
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

export async function GET(request: NextRequest) {
  console.log("[TEAM:ROSTER] Roster fetch attempt received.");

  try {
    await dbConnect();

    // Authenticate
    const session = parseSessionToken(request);
    if (!session) {
      console.log("[TEAM:ROSTER] Unauthenticated request rejected.");
      return NextResponse.json(
        { error: "UNAUTHORIZED", message: "AUTHENTICATION REQUIRED. PLEASE LOG IN." },
        { status: 401 },
      );
    }

    // Find current user
    const currentUser = await User.findById(session.userId);
    if (!currentUser) {
      return NextResponse.json(
        { error: "NOT_FOUND", message: "USER ACCOUNT NOT FOUND." },
        { status: 404 },
      );
    }

    if (!currentUser.teamId) {
      return NextResponse.json(
        {
          success: true,
          team: null,
          message: "YOU ARE NOT CURRENTLY ON A TEAM.",
        },
        { status: 200 },
      );
    }

    // Fetch team with populated member details
    const team = await Team.findById(currentUser.teamId).populate(
      "members",
      "name role githubUsername email",
    );

    if (!team) {
      return NextResponse.json(
        { error: "NOT_FOUND", message: "TEAM NOT FOUND." },
        { status: 404 },
      );
    }

    console.log(`[TEAM:ROSTER] Roster fetched for team ${team._id}`);

    return NextResponse.json(
      {
        success: true,
        team: {
          id: team._id.toString(),
          name: team.name,
          repoUrl: team.repoUrl,
          track: team.track,
          inviteToken: team.inviteToken,
          members: team.members.map((member: any) => ({
            id: member._id.toString(),
            name: member.name,
            role: member.role,
            githubUsername: member.githubUsername,
            email: member.email,
          })),
          memberCount: team.members.length,
        },
      },
      { status: 200 },
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "UNKNOWN ERROR";
    console.error("[TEAM:ROSTER] Unhandled error:", message);
    return NextResponse.json(
      {
        error: "INTERNAL_SERVER_ERROR",
        message: "A SYSTEM ERROR OCCURRED. PLEASE TRY AGAIN LATER.",
      },
      { status: 500 },
    );
  }
}
