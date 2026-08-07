import { Github } from "lucide-react";
import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0C] text-white border-t-2 border-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Link to="/">
              <h4 className="text-sm font-black tracking-tighter text-white hover:text-[#E60000] transition-colors">
                D3LTA<span className="text-[#E60000]">_</span>F0RK
              </h4>
            </Link>
            <span className="text-[10px] font-mono text-[#71717A] tracking-widest hidden sm:inline uppercase">
              // ALL RIGHTS RESERVED 2026
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#71717A] hover:text-[#E60000] transition-colors"
            >
              <Github className="h-6 w-6" />
            </a>
            <Link
              to="/auth"
              className="text-[10px] font-mono text-[#71717A] hover:text-white underline underline-offset-4 transition-colors uppercase"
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
