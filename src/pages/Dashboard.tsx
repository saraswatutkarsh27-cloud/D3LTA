import { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router";
import {
  Users, Terminal, Shield, ArrowRight, CheckCircle2, Clock, Lock,
  Hash, Copy, Check, ExternalLink, AlertTriangle, Plus, LogIn
} from "lucide-react";
import { fetchRoster, createTeam, joinTeam, type RosterTeamData } from "@/lib/api";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type ViewState = "loading" | "no-team" | "create-team" | "join-team" | "roster";

interface FormErrors {
  [key: string]: string;
}

// ---------------------------------------------------------------------------
// Roster View
// ---------------------------------------------------------------------------

function RosterView({ team, onRefresh }: { team: RosterTeamData; onRefresh: () => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopyToken = async () => {
    try {
      await navigator.clipboard.writeText(team.inviteToken);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = team.inviteToken;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const timelineSteps = [
    { label: "PROPOSAL SUBMITTED", status: "pending" as const, icon: Clock },
    { label: "EDITORIAL REVIEW", status: "locked" as const, icon: Clock },
    { label: "IN-PERSON ARENA TICKET", status: "locked" as const, icon: Lock },
  ];

  const statusStyles: Record<string, string> = {
    pending: "bg-white text-black/60 border-black",
    locked: "bg-black text-white/40 border-black",
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="border-4 border-black bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-mono text-black/40 tracking-widest mb-1">
              ACTIVE_SESSION
            </p>
            <h2 className="text-xl sm:text-2xl font-black tracking-tighter text-black">
              {team.name}{" "}
              <span className="text-[#00F0FF] text-sm font-mono font-bold">
                // #{team.id.slice(-6).toUpperCase()}
              </span>
            </h2>
            <p className="text-xs font-mono text-black/40 mt-1">
              {team.track} — {team.memberCount} MEMBER{team.memberCount !== 1 ? "S" : ""}
            </p>
          </div>
          <button
            onClick={onRefresh}
            className="px-5 py-3 bg-white text-black font-bold text-xs tracking-widest border-4 border-black hover:bg-black hover:text-white transition-all"
          >
            REFRESH
          </button>
        </div>
      </div>

      {/* Roster Table */}
      <div className="border-4 border-black bg-white">
        <div className="border-b-4 border-black px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 text-black" />
            <h3 className="text-sm font-black tracking-tighter text-black">CREW ROSTER</h3>
          </div>
        </div>

        <div className="divide-y-4 divide-black">
          {team.members.map((member) => (
            <div key={member.id} className="px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-10 h-10 border-4 border-black bg-[#F4F4F0] flex items-center justify-center shrink-0">
                  <span className="text-sm font-black font-mono text-black">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold font-mono text-black truncate">
                    {member.name}
                  </p>
                  <a
                    href={`https://github.com/${member.githubUsername}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-[#00F0FF] hover:underline inline-flex items-center gap-1"
                  >
                    @{member.githubUsername}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <span
                className={`shrink-0 px-3 py-1 text-[10px] font-bold tracking-widest border-2 border-black ${
                  member.role === "CAPTAIN"
                    ? "bg-[#00F0FF] text-black"
                    : "bg-[#00FF66] text-black"
                }`}
              >
                {member.role}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Invite Token */}
      <div className="border-4 border-black bg-white p-6">
        <div className="flex items-center gap-3 mb-4">
          <Hash className="h-5 w-5 text-black" />
          <h3 className="text-sm font-black tracking-tighter text-black">
            TEAM INVITE TOKEN
          </h3>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="flex-1 px-5 py-4 border-4 border-black bg-[#F4F4F0]">
            <code className="text-sm font-mono font-bold text-black tracking-wider">
              {team.inviteToken}
            </code>
          </div>
          <button
            onClick={handleCopyToken}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-black text-white font-bold text-xs tracking-widest border-4 border-black hover:bg-[#00F0FF] hover:text-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                COPIED_TO_CLIPBOARD!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                COPY TOKEN
              </>
            )}
          </button>
        </div>
      </div>

      {/* Round 1 Status Tracker */}
      <div className="border-4 border-black bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <Hash className="h-5 w-5 text-black" />
          <h3 className="text-sm font-black tracking-tighter text-black">
            ROUND 1 STATUS
          </h3>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-0 sm:gap-4">
          {timelineSteps.map((step, i) => (
            <div key={step.label} className="flex items-center gap-4 w-full sm:w-auto">
              <div
                className={`flex items-center gap-3 px-5 py-3 border-4 ${statusStyles[step.status]} transition-all flex-1 sm:flex-initial`}
              >
                <step.icon className="h-5 w-5 shrink-0" />
                <span className="text-xs font-bold tracking-wider whitespace-nowrap">
                  {i + 1}. {step.label}
                </span>
                <span className="text-[10px] font-mono font-bold tracking-widest">
                  ({step.status === "pending" ? "PENDING" : "LOCKED"})
                </span>
              </div>
              {i < timelineSteps.length - 1 && (
                <div className="hidden sm:flex items-center justify-center w-8 h-8 shrink-0">
                  <ArrowRight className="h-4 w-4 text-black/30" />
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-6 pt-6 border-t-4 border-black">
          <Link
            to="/dashboard/submit"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#00F0FF] text-black font-bold text-sm tracking-widest border-4 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all"
          >
            <Terminal className="h-5 w-5" />
            SUBMIT PROPOSAL
          </Link>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 gap-6">
        <Link
          to="/starter-kits"
          className="border-4 border-black bg-white p-6 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 border-4 border-black bg-[#F4F4F0]">
              <Terminal className="h-5 w-5 text-black" />
            </div>
            <h3 className="text-sm font-black tracking-tighter text-black">EXPLORE STARTER KITS</h3>
          </div>
          <p className="text-xs font-mono text-black/60 leading-relaxed">
            Browse available open-source repositories and find your baseline project.
          </p>
        </Link>
        <Link
          to="/dashboard/submit"
          className="border-4 border-black bg-white p-6 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 border-4 border-black bg-[#00F0FF]">
              <Shield className="h-5 w-5 text-black" />
            </div>
            <h3 className="text-sm font-black tracking-tighter text-black">SUBMIT PROPOSAL</h3>
          </div>
          <p className="text-xs font-mono text-black/60 leading-relaxed">
            Complete the Round 1 Blueprint submission form with your system architecture plan.
          </p>
        </Link>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Create Team Form
// ---------------------------------------------------------------------------

function CreateTeamForm({ onBack, onCreated }: { onBack: () => void; onCreated: () => void }) {
  const [name, setName] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const validate = () => {
    const e: FormErrors = {};
    if (!name.trim()) e.name = "TEAM NAME IS REQUIRED";
    if (!repoUrl.trim()) e.repoUrl = "REPOSITORY URL IS REQUIRED";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setApiError(null);
    try {
      await createTeam({ name: name.trim(), repoUrl: repoUrl.trim() });
      onCreated();
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "SYSTEM_ERROR");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-4 border-black bg-white p-8">
      {apiError && (
        <div className="mb-6 border-4 border-[#FF1493] bg-[#FF1493]/10 p-4">
          <p className="text-xs font-mono font-bold text-[#FF1493]">
            {"//"} {apiError}
          </p>
        </div>
      )}
      <div className="flex items-center gap-3 mb-6">
        <Plus className="h-5 w-5 text-black" />
        <h2 className="text-base font-black tracking-tighter text-black">CREATE TEAM</h2>
      </div>
      <div className="space-y-5">
        <div>
          <label className="block text-[10px] font-bold tracking-widest text-black/50 mb-2 font-mono">TEAM NAME</label>
          <input
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: "" })); }}
            placeholder="e.g. DELTA FORCE"
            className={`w-full px-4 py-3 text-sm font-mono font-bold border-4 bg-[#F4F4F0] text-black placeholder:text-black/30 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:bg-white transition-all ${
              errors.name ? "border-[#FF1493]" : "border-black"
            }`}
          />
          {errors.name && <p className="mt-1 text-xs font-mono text-[#FF1493] font-bold">! {errors.name}</p>}
        </div>
        <div>
          <label className="block text-[10px] font-bold tracking-widest text-black/50 mb-2 font-mono">REPOSITORY URL</label>
          <input
            type="url"
            value={repoUrl}
            onChange={(e) => { setRepoUrl(e.target.value); setErrors((p) => ({ ...p, repoUrl: "" })); }}
            placeholder="https://github.com/username/repo"
            className={`w-full px-4 py-3 text-sm font-mono font-bold border-4 bg-[#F4F4F0] text-black placeholder:text-black/30 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:bg-white transition-all ${
              errors.repoUrl ? "border-[#FF1493]" : "border-black"
            }`}
          />
          {errors.repoUrl && <p className="mt-1 text-xs font-mono text-[#FF1493] font-bold">! {errors.repoUrl}</p>}
        </div>
        <div className="flex gap-4 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 py-4 text-sm font-bold tracking-widest border-4 border-black bg-white text-black hover:bg-black hover:text-white transition-all"
          >
            BACK
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 py-4 bg-[#00F0FF] text-black font-bold text-sm tracking-widest border-4 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all disabled:opacity-50"
          >
            {isLoading ? (
              <span className="font-mono text-xs animate-pulse">DEPLOYING...</span>
            ) : (
              "DEPLOY TEAM"
            )}
          </button>
        </div>
      </div>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Join Team Form
// ---------------------------------------------------------------------------

function JoinTeamForm({ onBack, onJoined }: { onBack: () => void; onJoined: () => void }) {
  const [token, setToken] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) { setError("INVITE TOKEN IS REQUIRED"); return; }
    setIsLoading(true);
    setError(null);
    try {
      await joinTeam({ inviteToken: token.trim().toUpperCase() });
      onJoined();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "SYSTEM_ERROR";
      setError(msg);
      if (msg.includes("SLOTS")) {
        setError("TEAM SLOTS MAXED OUT");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-4 border-black bg-white p-8">
      {error && (
        <div className="mb-6 border-4 border-[#FF1493] bg-[#FF1493]/10 p-4">
          <p className="text-xs font-mono font-bold text-[#FF1493]">
            {"//"} {error}
          </p>
        </div>
      )}
      <div className="flex items-center gap-3 mb-6">
        <LogIn className="h-5 w-5 text-black" />
        <h2 className="text-base font-black tracking-tighter text-black">JOIN TEAM</h2>
      </div>
      <div className="space-y-5">
        <div>
          <label className="block text-[10px] font-bold tracking-widest text-black/50 mb-2 font-mono">
            INVITE TOKEN
          </label>
          <input
            type="text"
            value={token}
            onChange={(e) => setToken(e.target.value.toUpperCase())}
            placeholder="D3LTA-XXXXXX"
            className="w-full px-4 py-3 text-sm font-mono font-bold tracking-wider border-4 border-black bg-[#F4F4F0] text-black placeholder:text-black/30 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:bg-white transition-all"
          />
        </div>
        <div className="flex gap-4 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 py-4 text-sm font-bold tracking-widest border-4 border-black bg-white text-black hover:bg-black hover:text-white transition-all"
          >
            BACK
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 py-4 bg-[#00F0FF] text-black font-bold text-sm tracking-widest border-4 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all disabled:opacity-50"
          >
            {isLoading ? (
              <span className="font-mono text-xs animate-pulse">CONNECTING...</span>
            ) : (
              "CONNECT TO TEAM"
            )}
          </button>
        </div>
      </div>
    </form>
  );
}

// ---------------------------------------------------------------------------
// No Team — Choice Screen
// ---------------------------------------------------------------------------

function NoTeamChoice({ onChoose }: { onChoose: (action: "create" | "join") => void }) {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-10">
          <p className="text-[10px] font-mono text-black/40 tracking-widest mb-2">
            TEAM_REQUIRED
          </p>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tighter text-black">
            FIND YOUR CREW
          </h2>
          <p className="mt-3 text-sm font-mono text-black/60 max-w-md mx-auto">
            You need to be on a team to access the dashboard. Create a new squad or join an existing one.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          <button
            onClick={() => onChoose("create")}
            className="group border-4 border-black bg-white p-8 text-left hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
          >
            <div className="p-4 border-4 border-black bg-[#00F0FF] inline-block mb-5">
              <Plus className="h-8 w-8 text-black" />
            </div>
            <h3 className="text-lg font-black tracking-tighter text-black mb-2">
              FOUND A NEW TEAM
            </h3>
            <p className="text-xs font-mono text-black/60 leading-relaxed">
              Register your squad, claim a repository, and start building your delta fork. You'll receive a unique invite token to share with your crew.
            </p>
          </button>
          <button
            onClick={() => onChoose("join")}
            className="group border-4 border-black bg-white p-8 text-left hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
          >
            <div className="p-4 border-4 border-black bg-[#00FF66] inline-block mb-5">
              <LogIn className="h-8 w-8 text-black" />
            </div>
            <h3 className="text-lg font-black tracking-tighter text-black mb-2">
              JOIN EXISTING TEAM
            </h3>
            <p className="text-xs font-mono text-black/60 leading-relaxed">
              Got an invite code from your captain? Paste your D3LTA token here to connect with your squad and start contributing.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Dashboard Root
// ---------------------------------------------------------------------------

export default function Dashboard() {
  const navigate = useNavigate();
  const [view, setView] = useState<ViewState>("loading");
  const [team, setTeam] = useState<RosterTeamData | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const loadRoster = useCallback(async () => {
    setView("loading");
    setFetchError(null);
    try {
      const res = await fetchRoster();
      if (res.team) {
        setTeam(res.team);
        setView("roster");
      } else {
        setTeam(null);
        setView("no-team");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to load";
      // If 401, redirect to auth
      if (msg.includes("AUTHENTICATION") || msg.includes("UNAUTHORIZED")) {
        navigate("/auth");
        return;
      }
      setFetchError(msg);
      setView("no-team");
    }
  }, [navigate]);

  useEffect(() => {
    loadRoster();
  }, [loadRoster]);

  if (view === "loading") {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-sm font-mono text-black/40 tracking-widest animate-pulse">
          LOADING_SESSION...
        </div>
      </div>
    );
  }

  if (view === "no-team") {
    return <NoTeamChoice onChoose={(action) => setView(action === "create" ? "create-team" : "join-team")} />;
  }

  if (view === "create-team") {
    return (
      <div className="max-w-lg mx-auto px-4 py-12">
        <CreateTeamForm onBack={() => setView("no-team")} onCreated={loadRoster} />
      </div>
    );
  }

  if (view === "join-team") {
    return (
      <div className="max-w-lg mx-auto px-4 py-12">
        <JoinTeamForm onBack={() => setView("no-team")} onJoined={loadRoster} />
      </div>
    );
  }

  if (view === "roster" && team) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <RosterView team={team} onRefresh={loadRoster} />
      </div>
    );
  }

  return null;
}
