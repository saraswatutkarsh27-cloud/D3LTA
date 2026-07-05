import { useRef } from "react";
import { GitFork } from "lucide-react";
import { Link, NavLink } from "react-router";

const navLinks = [
  { label: "CONCEPT", href: "/" },
  { label: "STARTER KITS", href: "/starter-kits" },
  { label: "DASHBOARD", href: "/dashboard" },
];

export default function Navbar() {
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  const closeMobileMenu = () => {
    mobileMenuRef.current?.removeAttribute("open");
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#0A0A0C] border-b-2 border-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="group shrink-0">
            <h1 className="text-xl sm:text-2xl tracking-tighter text-white group-hover:text-[#E60000] transition-colors">
              D3LTA<span className="text-[#E60000]">_</span>F0RK
            </h1>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === "/"}
                className={({ isActive }) =>
                  `px-4 py-2 text-xs font-bold tracking-widest border-2 transition-all font-mono ${
                    isActive
                      ? "bg-[#E60000] text-white border-[#E60000] shadow-[4px_4px_0px_0px_#FFFFFF]"
                      : "bg-transparent text-white border-white hover:bg-white hover:text-black hover:shadow-[4px_4px_0px_0px_#E60000]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/dashboard/submit"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#E60000] text-white font-bold text-xs tracking-widest border-2 border-[#E60000] hover:shadow-[4px_4px_0px_0px_#FFFFFF] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all ml-4 font-mono"
            >
              <GitFork className="h-4 w-4" />
              SUBMIT PROPOSAL
            </NavLink>
          </div>

          {/* Mobile Burger Menu */}
          <details ref={mobileMenuRef} className="md:hidden group">
            <summary className="flex items-center gap-2 px-4 py-3 text-xs font-bold tracking-widest border-2 border-white bg-[#141417] text-white cursor-pointer list-none hover:bg-[#E60000] transition-colors font-mono">
              MENU
            </summary>
            <div className="absolute top-full left-0 right-0 bg-[#0A0A0C] border-b-2 border-white z-50 flex flex-col">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  end={link.href === "/"}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `px-6 py-4 text-xs font-bold tracking-widest border-t-2 border-white transition-colors font-mono ${
                      isActive ? "bg-[#E60000] text-white" : "text-white hover:bg-[#141417]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/dashboard/submit"
                onClick={closeMobileMenu}
                className="flex items-center gap-2 px-6 py-4 bg-[#E60000] text-white font-bold text-xs tracking-widest border-t-2 border-white hover:bg-white hover:text-black transition-colors font-mono"
              >
                <GitFork className="h-4 w-4" />
                SUBMIT PROPOSAL
              </NavLink>
            </div>
          </details>
        </div>
      </div>
    </nav>
  );
}
