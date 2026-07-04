import { Github } from "lucide-react";
import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Link to="/">
              <h4 className="text-sm font-black tracking-tighter text-white hover:text-[#00F0FF] transition-colors">
                D3LTA<span className="text-[#00F0FF]">_</span>F0RK
              </h4>
            </Link>
            <span className="text-[10px] font-mono text-white/40 tracking-widest hidden sm:inline">
              // ALL RIGHTS RESERVED 2026
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-[#00F0FF] transition-colors"
            >
              <Github className="h-6 w-6" />
            </a>
            <Link
              to="/auth"
              className="text-xs font-mono text-white/60 hover:text-white underline underline-offset-4 transition-colors"
            >
              SIGN IN
            </Link>
          </div>
        </div>

        {/* Mobile copyright */}
        <p className="mt-6 text-[10px] font-mono text-white/30 tracking-widest text-center sm:hidden">
          // ALL RIGHTS RESERVED 2026
        </p>
      </div>
    </footer>
  );
}
