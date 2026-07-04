import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowRight, AlertTriangle, Terminal, Github, User, Mail, Lock, CheckCircle2 } from "lucide-react";
import { register, login } from "@/lib/api";

type AuthMode = "login" | "register";

interface FormState {
  email: string;
  password: string;
  name: string;
  githubUsername: string;
}

export default function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>("login");
  const [form, setForm] = useState<FormState>({
    email: "",
    password: "",
    name: "",
    githubUsername: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      if (mode === "register") {
        if (!form.name.trim()) throw new Error("NAME IS REQUIRED");
        if (!form.githubUsername.trim()) throw new Error("GITHUB USERNAME IS REQUIRED");

        await register({
          email: form.email,
          password: form.password,
          name: form.name,
          githubUsername: form.githubUsername,
        });

        // Auto-login after registration
        const loginRes = await login({
          email: form.email,
          password: form.password,
        });
        setSuccessMessage(`SESSION_INITIALIZED // ${loginRes.user.name}`);
        setTimeout(() => {
          navigate("/dashboard");
        }, 500);
      } else {
        const res = await login({
          email: form.email,
          password: form.password,
        });
        setSuccessMessage(`SESSION_INITIALIZED // ${res.user.name}`);
        setTimeout(() => {
          navigate("/dashboard");
        }, 500);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "SYSTEM_ERROR";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F4F0] flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link to="/" className="block text-center mb-8">
            <h1 className="text-2xl font-black tracking-tighter text-black">
              D3LTA<span className="text-[#00F0FF]">_</span>F0RK
            </h1>
          </Link>

          {/* Error Banner */}
          {error && (
            <div className="mb-6 border-4 border-[#FF1493] bg-[#FF1493]/10 p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-[#FF1493] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#FF1493] font-mono">
                    CRITICAL_ERROR
                  </p>
                  <p className="text-xs font-mono text-black/70 mt-1">
                    {"//"} {error}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Success Banner */}
          {successMessage && (
            <div className="mb-6 border-4 border-[#00FF66] bg-[#00FF66]/10 p-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#00FF66] shrink-0" />
                <p className="text-xs font-mono text-black font-bold tracking-wider">
                  {successMessage}
                </p>
              </div>
            </div>
          )}

          {/* Auth Form Card */}
          <div className="border-4 border-black bg-white">
            {/* Tabs */}
            <div className="flex border-b-4 border-black">
              <button
                onClick={() => { setMode("login"); setError(null); setSuccessMessage(null); }}
                className={`flex-1 py-4 text-sm font-bold tracking-widest border-r-4 border-black transition-all ${
                  mode === "login"
                    ? "bg-[#00F0FF] text-black"
                    : "bg-white text-black/40 hover:bg-[#00F0FF]/50"
                }`}
              >
                <Lock className="h-4 w-4 inline-block mr-2" />
                SIGN IN
              </button>
              <button
                onClick={() => { setMode("register"); setError(null); setSuccessMessage(null); }}
                className={`flex-1 py-4 text-sm font-bold tracking-widest transition-all ${
                  mode === "register"
                    ? "bg-[#00F0FF] text-black"
                    : "bg-white text-black/40 hover:bg-[#00F0FF]/50"
                }`}
              >
                <User className="h-4 w-4 inline-block mr-2" />
                REGISTER
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
              {/* Name (Register only) */}
              {mode === "register" && (
                <div>
                  <label className="block text-[10px] font-bold tracking-widest text-black/50 mb-2 font-mono">
                    TEAM MEMBER NAME
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-black/30" />
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder="e.g. JANE DOE"
                      className="w-full pl-10 pr-4 py-3 text-sm font-mono font-bold border-4 border-black bg-[#F4F4F0] text-black placeholder:text-black/20 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:bg-white transition-all"
                      required={mode === "register"}
                    />
                  </div>
                </div>
              )}

              {/* GitHub Username (Register only) */}
              {mode === "register" && (
                <div>
                  <label className="block text-[10px] font-bold tracking-widest text-black/50 mb-2 font-mono">
                    GITHUB USERNAME
                  </label>
                  <div className="relative">
                    <Github className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-black/30" />
                    <input
                      type="text"
                      value={form.githubUsername}
                      onChange={(e) => updateField("githubUsername", e.target.value)}
                      placeholder="e.g. janedoe"
                      className="w-full pl-10 pr-4 py-3 text-sm font-mono font-bold border-4 border-black bg-[#F4F4F0] text-black placeholder:text-black/20 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:bg-white transition-all"
                      required={mode === "register"}
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div>
                <label className="block text-[10px] font-bold tracking-widest text-black/50 mb-2 font-mono">
                  EMAIL ADDRESS
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-black/30" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="captain@d3lta.dev"
                    className="w-full pl-10 pr-4 py-3 text-sm font-mono font-bold border-4 border-black bg-[#F4F4F0] text-black placeholder:text-black/20 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:bg-white transition-all"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-[10px] font-bold tracking-widest text-black/50 mb-2 font-mono">
                  PASSWORD
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-black/30" />
                  <input
                    type="password"
                    value={form.password}
                    onChange={(e) => updateField("password", e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 text-sm font-mono font-bold border-4 border-black bg-[#F4F4F0] text-black placeholder:text-black/20 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:bg-white transition-all"
                    required
                    minLength={6}
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-[#00F0FF] text-black font-bold text-sm tracking-widest border-4 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="font-mono text-xs tracking-widest animate-pulse">
                    {mode === "register" ? "COMPILING_PROFILE..." : "AUTHENTICATING..."}
                  </span>
                ) : (
                  <>
                    <Terminal className="h-5 w-5" />
                    {mode === "register" ? "COMPILE PROFILE" : "INITIALIZE SESSION"}
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </button>
            </form>

            {/* Legal footer */}
            <div className="border-t-4 border-black py-4 px-6 bg-black">
              <p className="text-[10px] font-mono text-white/40 tracking-widest text-center">
                D3LTA F0RK // U18 OPEN-SOURCE HACKATHON
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
