import mongoose, { Document, Model, Schema } from "mongoose";

// ---------------------------------------------------------------------------
// TypeScript interfaces
// ---------------------------------------------------------------------------

export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
  githubUsername: string;
  teamId: mongoose.Types.ObjectId | null;
  role: "CAPTAIN" | "MEMBER" | "UNASSIGNED";
  createdAt: Date;
  updatedAt: Date;
}

export interface ITeam extends Document {
  name: string;
  repoUrl: string;
  track: string;
  inviteToken: string;
  members: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

// ---------------------------------------------------------------------------
// Mongoose schemas
// ---------------------------------------------------------------------------

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: [true, "EMAIL IS REQUIRED"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "PASSWORD IS REQUIRED"],
      select: false,
    },
    name: {
      type: String,
      required: [true, "NAME IS REQUIRED"],
    },
    githubUsername: {
      type: String,
      required: [true, "GITHUB USERNAME IS REQUIRED"],
    },
    teamId: {
      type: Schema.Types.ObjectId,
      ref: "Team",
      default: null,
    },
    role: {
      type: String,
      enum: ["CAPTAIN", "MEMBER", "UNASSIGNED"],
      default: "UNASSIGNED",
    },
  },
  {
    timestamps: true,
  },
);

const teamSchema = new Schema<ITeam>(
  {
    name: {
      type: String,
      required: [true, "TEAM NAME IS REQUIRED"],
      unique: true,
      trim: true,
    },
    repoUrl: {
      type: String,
      required: [true, "REPOSITORY URL IS REQUIRED"],
    },
    track: {
      type: String,
      required: true,
      default: "Next.js Desktop App",
    },
    inviteToken: {
      type: String,
      required: true,
      unique: true,
    },
    members: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: "User",
        },
      ],
      validate: [
        {
          validator: function (this: ITeam, val: mongoose.Types.ObjectId[]) {
            return val.length <= 4;
          },
          message: "TEAM SLOTS MAXED OUT",
        },
      ],
    },
  },
  {
    timestamps: true,
  },
);

// ---------------------------------------------------------------------------
// Models
// ---------------------------------------------------------------------------

export const User: Model<IUser> =
  mongoose.models.User ?? mongoose.model<IUser>("User", userSchema);

export const Team: Model<ITeam> =
  mongoose.models.Team ?? mongoose.model<ITeam>("Team", teamSchema);
