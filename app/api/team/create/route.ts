import { NextRequest, NextResponse } from "next/server";
import dbConnect from "../../../../lib/db";
import { parseSessionToken } from "../../../../lib/auth";
import { generateInviteToken } from "../../../../lib/invite";
import { Team, User } from "../../../../models/Schemas";
import mongoose from "mongoose";

interface CreateTeamBody {
  name?: string;
  repoUrl?: string;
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

    // Check if user already belongs to a team
    const currentUser = await User.findById(session.userId);
    if (!currentUser) {
      return NextResponse.json(
        { error: "NOT_FOUND", message: "USER ACCOUNT NOT FOUND." },
        { status: 404 },
      );
    }

    if (currentUser.teamId) {
      console.log(`[TEAM:CREATE] User ${session.userId} is already on team ${currentUser.teamId}.`);
      return NextResponse.json(
        {
          error: "CONFLICT",
          message: "YOU ARE ALREADY ON A TEAM. LEAVE YOUR CURRENT TEAM FIRST.",
        },
        { status: 409 },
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

    // Generate unique invite token (format: D3LTA-[A-Z0-9]{6})
    const inviteToken = generateInviteToken();

    // Execute team creation and captain assignment in a transaction
    const mongooseConnection = mongoose.connection;
    const dbSession = await mongooseConnection.startSession();
    dbSession.startTransaction();

    try {
      const [team] = await Team.create(
        [
          {
            name: name.trim(),
            repoUrl: repoUrl.trim(),
            track: "Next.js Desktop App",
            inviteToken,
            members: [session.userId],
          },
        ],
        { session: dbSession },
      );

      await User.findByIdAndUpdate(
        session.userId,
        { teamId: team._id, role: "CAPTAIN" },
        { session: dbSession },
      );

      await dbSession.commitTransaction();
      console.log(
        `[TEAM:CREATE] Team created successfully: ${team._id} (token: ${inviteToken})`,
      );

      await dbSession.endSession();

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
    } catch (txErr: unknown) {
      await dbSession.abortTransaction();
      await dbSession.endSession();
      throw txErr; // re-thrown to outer catch
    }
  } catch (err: unknown) {
    // Handle duplicate team name gracefully
    if (
      err instanceof Error &&
      "code" in err &&
      (err as Record<string, unknown>).code === 11000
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
