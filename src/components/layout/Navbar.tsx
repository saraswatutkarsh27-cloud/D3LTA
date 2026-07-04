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
    <nav className="sticky top-0 z-50 bg-[#F4F4F0] border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="group shrink-0">
            <h1 className="text-xl sm:text-2xl tracking-tighter text-black group-hover:opacity-70 transition-opacity">
              D3LTA<span className="text-[#00F0FF]">_</span>F0RK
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
                  `px-4 py-2 text-sm font-bold tracking-widest border-4 border-black transition-all ${
                    isActive
                      ? "bg-[#00F0FF] text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                      : "bg-transparent text-black hover:bg-[#00F0FF] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/dashboard/submit"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#00F0FF] text-black font-bold text-sm tracking-widest border-4 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all ml-4"
            >
              <GitFork className="h-4 w-4" />
              SUBMIT PROPOSAL
            </NavLink>
          </div>

          {/* Mobile Burger Menu */}
          <details ref={mobileMenuRef} className="md:hidden group">
            <summary className="flex items-center gap-2 px-4 py-3 text-sm font-bold tracking-widest border-4 border-black bg-white cursor-pointer list-none hover:bg-[#00F0FF] transition-colors">
              MENU
            </summary>
            <div className="absolute top-full left-0 right-0 bg-[#F4F4F0] border-b-4 border-black z-50 flex flex-col">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  end={link.href === "/"}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `px-6 py-4 text-sm font-bold tracking-widest border-t-4 border-black transition-colors ${
                      isActive ? "bg-[#00F0FF] text-black" : "hover:bg-[#00F0FF]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/dashboard/submit"
                onClick={closeMobileMenu}
                className="flex items-center gap-2 px-6 py-4 bg-[#00F0FF] text-black font-bold text-sm tracking-widest border-t-4 border-black hover:bg-black hover:text-white transition-colors"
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
