import { Users, Terminal, Shield, ArrowRight, CheckCircle2, Clock, Lock, Hash } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "@/hooks/use-auth";

function RegistrationForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    teamName: "",
    captainEmail: "",
    discordHandle: "",
    memberCount: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [registered, setRegistered] = useState(false);
  const [assignedId] = useState(
    `#D4-${Math.floor(1000 + Math.random() * 9000)}`
  );

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.teamName.trim())
      newErrors.teamName = "TEAM NAME IS REQUIRED";
    if (!formData.captainEmail.trim())
      newErrors.captainEmail = "CAPTAIN EMAIL IS REQUIRED";
    else if (!/\S+@\S+\.\S+/.test(formData.captainEmail))
      newErrors.captainEmail = "INVALID EMAIL FORMAT";
    if (!formData.discordHandle.trim())
      newErrors.discordHandle = "DISCORD HANDLE IS REQUIRED";
    if (!formData.memberCount.trim())
      newErrors.memberCount = "MEMBER COUNT IS REQUIRED";
    else if (isNaN(Number(formData.memberCount)) || Number(formData.memberCount) < 1)
      newErrors.memberCount = "MUST BE AT LEAST 1";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setRegistered(true);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  if (registered) {
    return (
      <div className="border-4 border-[#00F0FF] bg-white p-8 sm:p-10 flex flex-col items-center text-center">
        <CheckCircle2 className="h-16 w-16 text-[#00F0FF] mb-6" />
        <h2 className="text-2xl font-black tracking-tighter text-black mb-2">
          TEAM REGISTERED
        </h2>
        <p className="font-mono text-sm text-black/60 mb-4">
          {formData.teamName} // {assignedId}
        </p>
        <p className="font-mono text-xs text-black/40 mb-8 max-w-sm">
          Your team profile has been created. Proceed to the proposal portal to submit your Round 1 Blueprint.
        </p>
        <Link
          to="/dashboard/submit"
          className="inline-flex items-center gap-3 px-8 py-4 bg-[#00F0FF] text-black font-bold text-sm tracking-widest border-4 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all"
        >
          SUBMIT PROPOSAL
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border-4 border-black bg-white p-8 sm:p-10">
      <h2 className="text-lg font-black tracking-tighter text-black mb-6">
        CREATE TEAM PROFILE
      </h2>

      <div className="space-y-5">
        {/* Team Name */}
        <div>
          <label className="block text-xs font-bold tracking-widest text-black/60 mb-2 font-mono">
            TEAM NAME
          </label>
          <input
            type="text"
            value={formData.teamName}
            onChange={(e) => handleChange("teamName", e.target.value)}
            placeholder="e.g. DELTA FORCE"
            className={`w-full px-4 py-3 text-sm font-mono font-bold border-4 bg-[#F4F4F0] text-black placeholder:text-black/30 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:bg-white transition-all ${
              errors.teamName ? "border-[#FF1493] bg-[#FF1493]/5" : "border-black"
            }`}
          />
          {errors.teamName && (
            <p className="mt-2 text-xs font-bold tracking-wider text-[#FF1493] font-mono">
              ! {errors.teamName}
            </p>
          )}
        </div>

        {/* Captain Email */}
        <div>
          <label className="block text-xs font-bold tracking-widest text-black/60 mb-2 font-mono">
            CAPTAIN EMAIL
          </label>
          <input
            type="email"
            value={formData.captainEmail}
            onChange={(e) => handleChange("captainEmail", e.target.value)}
            placeholder="captain@example.com"
            className={`w-full px-4 py-3 text-sm font-mono font-bold border-4 bg-[#F4F4F0] text-black placeholder:text-black/30 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:bg-white transition-all ${
              errors.captainEmail ? "border-[#FF1493] bg-[#FF1493]/5" : "border-black"
            }`}
          />
          {errors.captainEmail && (
            <p className="mt-2 text-xs font-bold tracking-wider text-[#FF1493] font-mono">
              ! {errors.captainEmail}
            </p>
          )}
        </div>

        {/* Discord/Telegram Handle */}
        <div>
          <label className="block text-xs font-bold tracking-widest text-black/60 mb-2 font-mono">
            DISCORD / TELEGRAM HANDLE
          </label>
          <input
            type="text"
            value={formData.discordHandle}
            onChange={(e) => handleChange("discordHandle", e.target.value)}
            placeholder="@username#0000"
            className={`w-full px-4 py-3 text-sm font-mono font-bold border-4 bg-[#F4F4F0] text-black placeholder:text-black/30 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:bg-white transition-all ${
              errors.discordHandle ? "border-[#FF1493] bg-[#FF1493]/5" : "border-black"
            }`}
          />
          {errors.discordHandle && (
            <p className="mt-2 text-xs font-bold tracking-wider text-[#FF1493] font-mono">
              ! {errors.discordHandle}
            </p>
          )}
        </div>

        {/* Member Count */}
        <div>
          <label className="block text-xs font-bold tracking-widest text-black/60 mb-2 font-mono">
            MEMBER COUNT
          </label>
          <input
            type="number"
            min="1"
            max="6"
            value={formData.memberCount}
            onChange={(e) => handleChange("memberCount", e.target.value)}
            placeholder="2-6"
            className={`w-full px-4 py-3 text-sm font-mono font-bold border-4 bg-[#F4F4F0] text-black placeholder:text-black/30 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:bg-white transition-all ${
              errors.memberCount ? "border-[#FF1493] bg-[#FF1493]/5" : "border-black"
            }`}
          />
          {errors.memberCount && (
            <p className="mt-2 text-xs font-bold tracking-wider text-[#FF1493] font-mono">
              ! {errors.memberCount}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-[#00F0FF] text-black font-bold text-sm tracking-widest border-4 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all flex items-center justify-center gap-3"
        >
          <Users className="h-5 w-5" />
          REGISTER TEAM
        </button>
      </div>
    </form>
  );
}

function AuthenticatedDashboard() {
  const { user, signOut } = useAuth();

  const timelineSteps = [
    {
      label: "PROPOSAL SUBMITTED",
      status: "active" as const,
      icon: CheckCircle2,
    },
    {
      label: "EDITORIAL REVIEW",
      status: "pending" as const,
      icon: Clock,
    },
    {
      label: "IN-PERSON ARENA TICKET",
      status: "locked" as const,
      icon: Lock,
    },
  ];

  const statusConfig = {
    active: "bg-[#00F0FF] text-black border-black",
    pending: "bg-white text-black/40 border-black/30",
    locked: "bg-black text-white/40 border-black",
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="border-4 border-black bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-black/40 tracking-widest mb-1">
              WELCOME BACK
            </p>
            <h2 className="text-xl sm:text-2xl font-black tracking-tighter text-black font-mono">
              {user?.name || "YOUR TEAM"} // ASSIGNED ID:{" "}
              <span className="text-[#00F0FF]">#D4-0294</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard/submit"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#00F0FF] text-black font-bold text-xs tracking-widest border-4 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all"
            >
              <Terminal className="h-4 w-4" />
              SUBMIT PROPOSAL
            </Link>
            <button
              onClick={() => signOut()}
              className="px-4 py-3 bg-white text-black font-bold text-xs tracking-widest border-4 border-black hover:bg-black hover:text-white transition-all"
            >
              SIGN OUT
            </button>
          </div>
        </div>
      </div>

      {/* Round 1 Status Tracker */}
      <div className="border-4 border-black bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-8">
          <Hash className="h-5 w-5 text-black" />
          <h3 className="text-sm font-black tracking-tighter text-black">
            ROUND 1 STATUS
          </h3>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-0 sm:gap-4">
          {timelineSteps.map((step, i) => (
            <div key={step.label} className="flex items-center gap-4 w-full sm:w-auto">
              <div
                className={`flex items-center gap-3 px-5 py-3 border-4 ${statusConfig[step.status]} transition-all flex-1 sm:flex-initial`}
              >
                <step.icon className="h-5 w-5 shrink-0" />
                <span className="text-xs font-bold tracking-wider whitespace-nowrap">
                  {i + 1}. {step.label}
                </span>
                <span
                  className={`text-[10px] font-mono font-bold tracking-widest ${
                    step.status === "active"
                      ? "text-black"
                      : step.status === "pending"
                      ? "text-black/30"
                      : "text-white/30"
                  }`}
                >
                  (
                  {step.status === "active"
                    ? "ACTIVE"
                    : step.status === "pending"
                    ? "PENDING"
                    : "LOCKED"}
                  )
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
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 gap-6">
        <Link
          to="/starter-kits"
          className="border-4 border-black bg-white p-6 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all group"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 border-4 border-black bg-[#F4F4F0]">
              <Terminal className="h-5 w-5 text-black" />
            </div>
            <h3 className="text-sm font-black tracking-tighter text-black">
              EXPLORE STARTER KITS
            </h3>
          </div>
          <p className="text-xs font-mono text-black/60 leading-relaxed">
            Browse available open-source repositories and find your baseline project.
          </p>
        </Link>

        <Link
          to="/dashboard/submit"
          className="border-4 border-black bg-white p-6 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all group"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 border-4 border-black bg-[#00F0FF]">
              <Shield className="h-5 w-5 text-black" />
            </div>
            <h3 className="text-sm font-black tracking-tighter text-black">
              SUBMIT PROPOSAL
            </h3>
          </div>
          <p className="text-xs font-mono text-black/60 leading-relaxed">
            Complete the Round 1 Blueprint submission form with your system architecture plan.
          </p>
        </Link>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-sm font-mono text-black/40 tracking-widest animate-pulse">
          LOADING...
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <AuthenticatedDashboard />
      </div>
    );
  }

  // Unauthenticated — Split Screen Registration
  return (
    <div className="min-h-[calc(100vh-160px)]">
      <div className="grid lg:grid-cols-2 min-h-full">
        {/* Left: Registration Form */}
        <div className="border-b-4 lg:border-b-0 lg:border-r-4 border-black p-8 sm:p-12 lg:p-16 flex items-center">
          <div className="w-full max-w-lg mx-auto">
            <p className="text-xs font-mono text-black/40 tracking-widest mb-2">
              STEP 1 OF 2
            </p>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tighter text-black mb-8">
              REGISTER YOUR TEAM
            </h2>
            <RegistrationForm />
          </div>
        </div>

        {/* Right: Hacker Typography */}
        <div className="bg-black p-8 sm:p-12 lg:p-16 flex items-center">
          <div className="max-w-lg mx-auto text-white">
            <div className="border-4 border-[#00F0FF] p-8 mb-8 inline-block">
              <p className="text-[10px] font-mono text-[#00F0FF] tracking-widest mb-4">
                {"//"} SYSTEM REQUIREMENTS
              </p>
              <ul className="space-y-3">
                {[
                  "2-6 team members per squad",
                  "All members must be U18",
                  "Open source experience preferred",
                  "Each member needs a GitHub account",
                ].map((req) => (
                  <li key={req} className="flex items-start gap-3 text-sm font-mono text-white/80">
                    <span className="mt-1 h-2 w-2 bg-[#00F0FF] shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l-4 border-[#00F0FF] pl-6">
              <p className="text-3xl sm:text-4xl font-black tracking-tighter leading-[1.1] mb-4">
                FORK THE
                <br />
                SOURCE.
                <br />
                <span className="text-[#00F0FF]">BUILD THE DELTA.</span>
              </p>
              <p className="text-xs font-mono text-white/40 mt-4">
                D3LTA F0RK // U18 OPEN-SOURCE HACKATHON
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
