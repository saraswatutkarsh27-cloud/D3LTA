const API_BASE = "/api";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface ApiError {
  error: string;
  message: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  name: string;
  githubUsername: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface UserResponse {
  id: string;
  email: string;
  name: string;
  githubUsername: string;
  role: "CAPTAIN" | "MEMBER" | "UNASSIGNED";
  teamId: string | null;
}

export interface RegisterResponse {
  success: true;
  user: UserResponse;
}

export interface LoginResponse {
  success: true;
  user: UserResponse;
}

export interface CreateTeamInput {
  name: string;
  repoUrl: string;
}

export interface TeamResponse {
  id: string;
  name: string;
  repoUrl: string;
  track: string;
  inviteToken: string;
  memberCount: number;
}

export interface CreateTeamResponse {
  success: true;
  team: TeamResponse;
}

export interface JoinTeamInput {
  inviteToken: string;
}

export interface JoinTeamResponse {
  success: true;
  team: {
    id: string;
    name: string;
    track: string;
    memberCount: number;
  };
}

export interface RosterMember {
  id: string;
  name: string;
  role: "CAPTAIN" | "MEMBER" | "UNASSIGNED";
  githubUsername: string;
  email: string;
}

export interface RosterTeamData {
  id: string;
  name: string;
  repoUrl: string;
  track: string;
  inviteToken: string;
  members: RosterMember[];
  memberCount: number;
}

export interface RosterResponse {
  success: true;
  team: RosterTeamData | null;
  message?: string;
}

export interface ProposalInput {
  githubUrl: string;
  coreLogic: string;
  nativeFeatures: string;
  osBridges: string;
  acceptCommitRule: boolean;
  acceptLiveReview: boolean;
}

// ---------------------------------------------------------------------------
// Fetch helpers
// ---------------------------------------------------------------------------

async function request<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  let data: unknown;
  const contentType = res.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    data = await res.json();
  } else {
    // Handle non-JSON responses (e.g. proxy error pages, plain text errors)
    const text = await res.text();
    if (!res.ok) {
      throw new Error(text || `REQUEST_FAILED_${res.status}`);
    }
    // If response is ok but not JSON, try parsing anyway as fallback
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!res.ok) {
    const err = data as ApiError;
    throw new Error(err.message || `REQUEST_FAILED_${res.status}`);
  }

  return data as T;
}

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

export async function register(input: RegisterInput): Promise<RegisterResponse> {
  return request<RegisterResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function login(input: LoginInput): Promise<LoginResponse> {
  return request<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

// ---------------------------------------------------------------------------
// Team
// ---------------------------------------------------------------------------

export async function createTeam(
  input: CreateTeamInput,
): Promise<CreateTeamResponse> {
  return request<CreateTeamResponse>("/team/create", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function joinTeam(
  input: JoinTeamInput,
): Promise<JoinTeamResponse> {
  return request<JoinTeamResponse>("/team/join", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function fetchRoster(): Promise<RosterResponse> {
  return request<RosterResponse>("/team/roster", {
    method: "GET",
  });
}

// ---------------------------------------------------------------------------
// Proposals
// ---------------------------------------------------------------------------

export async function submitProposal(
  input: ProposalInput,
): Promise<{ success: true; id: string }> {
  return request<{ success: true; id: string }>("/proposals/create", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
