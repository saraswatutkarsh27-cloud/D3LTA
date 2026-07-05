import { Search, ExternalLink, BookOpen, Cpu, Star } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

interface RepoCard {
  name: string;
  language: string;
  description: string;
  category: "web" | "desktop";
  githubUrl: string;
  featured?: boolean;
}

const starterRepos: RepoCard[] = [
  {
    name: "NEXT.JS + TAURI DESKTOP BOILERPLATE",
    language: "TypeScript",
    description:
      "Official starter template. Next.js frontend with Tauri v2 native shell. Pre-configured with desktop menus, system tray, and file system APIs.",
    category: "desktop",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    name: "CLI IMAGE PROCESSING TOOL",
    language: "Rust",
    description:
      "Lightweight command-line image resizer and format converter. Built with Rust's image crate. Perfect base for wrapping into a GUI.",
    category: "web",
    githubUrl: "https://github.com",
  },
  {
    name: "REALTIME CHAT SERVER",
    language: "Go",
    description:
      "WebSocket-based chat server with room management and message history. Clean API surface for building a desktop chat client.",
    category: "web",
    githubUrl: "https://github.com",
  },
  {
    name: "TAURI FILE EXPLORER SHELL",
    language: "Rust",
    description:
      "Minimal file system navigator built on Tauri. Demonstrates native directory traversal, file metadata reading, and drag-and-drop.",
    category: "desktop",
    githubUrl: "https://github.com",
  },
  {
    name: "MARKDOWN NOTE TAKER",
    language: "Python",
    description:
      "Simple markdown parsing and rendering engine. Supports GitHub-flavored markdown with syntax highlighting. Wrap into a desktop note app.",
    category: "web",
    githubUrl: "https://github.com",
  },
  {
    name: "SYSTEM TRAY MENU MANAGER",
    language: "Rust",
    description:
      "Cross-platform system tray integration library. Native context menus, notifications, and background process management for desktop apps.",
    category: "desktop",
    githubUrl: "https://github.com",
  },
  {
    name: "LOCAL FILE SEARCH ENGINE",
    language: "Go",
    description:
      "Full-text search indexer for local files. Uses Bleve for indexing. Build a desktop search UI on top of this core.",
    category: "desktop",
    githubUrl: "https://github.com",
  },
  {
    name: "WEBSOCKET DASHBOARD CLIENT",
    language: "TypeScript",
    description:
      "Next.js dashboard template with real-time WebSocket data feeds. Charts, tables, and live event logs pre-configured.",
    category: "web",
    githubUrl: "https://github.com",
  },
];

function RepoCardComponent({ repo }: { repo: RepoCard }) {
  const languageColors: Record<string, string> = {
    TypeScript: "bg-white text-black",
    Rust: "bg-[#E60000] text-white",
    Go: "bg-[#FFFFFF] text-black border-white",
    Python: "bg-[#71717A] text-white",
  };

  return (
    <div
      className={`border-2 border-white bg-[#141417] hover:shadow-[8px_8px_0px_0px_#E60000] transition-all ${
        repo.featured ? "border-[#E60000] md:col-span-2" : ""
      }`}
    >
      {/* Card Header */}
      <div className="border-b-2 border-white px-5 py-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm font-extrabold font-mono tracking-tight text-white uppercase">
              {repo.name}
            </h3>
            {repo.featured && (
              <Star className="h-4 w-4 text-[#E60000] fill-[#E60000]" />
            )}
          </div>
        </div>
        <span
          className={`shrink-0 px-3 py-1 text-[10px] font-bold tracking-widest border-2 border-white uppercase font-mono ${
            languageColors[repo.language] || "bg-white text-black"
          }`}
        >
          {repo.language}
        </span>
      </div>

      {/* Card Body */}
      <div className="px-5 py-5">
        <p className="text-xs font-mono leading-relaxed text-[#71717A] uppercase">
          {repo.description}
        </p>
      </div>

      {/* Card Footer */}
      <div className="border-t-2 border-white px-5 py-3">
        <a
          href={repo.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 px-4 py-2 bg-[#E60000] text-white font-bold text-[10px] tracking-widest border-2 border-[#E60000] hover:bg-white hover:text-black hover:shadow-[4px_4px_0px_0px_#FFFFFF] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all font-mono uppercase"
        >
          <ExternalLink className="h-3 w-3" />
          FORK BASELINE REPO
        </a>
      </div>
    </div>
  );
}

export default function StarterKits() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "web" | "desktop">(
    "all"
  );

  const filteredRepos = starterRepos.filter((repo) => {
    const matchesSearch =
      repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.language.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      activeFilter === "all" || repo.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  // Separate featured and regular repos
  const featured = filteredRepos.filter((r) => r.featured);
  const regular = filteredRepos.filter((r) => !r.featured);

  return (
    <div>
      {/* Page Header */}
      <section className="border-b-2 border-white bg-[#0A0A0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white uppercase">
            STARTER KITS
            <span className="text-[#E60000]">_</span> REPOS
          </h1>
          <p className="mt-4 max-w-xl text-xs sm:text-base font-mono text-[#71717A] uppercase">
            Choose your baseline repository. Fork it. Transform it into a
            desktop-native Next.js application.
          </p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="border-b-2 border-white bg-[#0A0A0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          {/* Search Bar */}
          <div className="relative max-w-2xl mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#71717A]" />
            <input
              type="text"
              placeholder="SEARCH REPOSITORIES BY NAME, LANGUAGE, OR DESCRIPTION..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 text-xs font-mono font-bold tracking-wider border-2 border-white bg-[#0A0A0C] text-white placeholder:text-[#71717A] focus:outline-none focus:shadow-[4px_4px_0px_0px_#E60000] transition-all uppercase"
            />
          </div>

          {/* Filter Blocks */}
          <div className="flex flex-col sm:flex-row gap-4 font-mono">
            <button
              onClick={() => setActiveFilter("web")}
              className={`flex-1 flex items-center justify-center gap-3 px-6 py-4 text-[10px] font-bold tracking-widest border-2 border-white transition-all uppercase ${
                activeFilter === "web"
                  ? "bg-[#E60000] text-white border-[#E60000] shadow-[8px_8px_0px_0px_#FFFFFF]"
                  : "bg-[#0A0A0C] text-[#71717A] hover:bg-white hover:text-black hover:shadow-[8px_8px_0px_0px_#E60000]"
              }`}
            >
              <BookOpen className="h-5 w-5" />
              NEXT.JS WEB SYSTEMS
            </button>
            <button
              onClick={() => setActiveFilter("desktop")}
              className={`flex-1 flex items-center justify-center gap-3 px-6 py-4 text-[10px] font-bold tracking-widest border-2 border-white transition-all uppercase ${
                activeFilter === "desktop"
                  ? "bg-[#E60000] text-white border-[#E60000] shadow-[8px_8px_0px_0px_#FFFFFF]"
                  : "bg-[#0A0A0C] text-[#71717A] hover:bg-white hover:text-black hover:shadow-[8px_8px_0px_0px_#E60000]"
              }`}
            >
              <Cpu className="h-5 w-5" />
              DESKTOP SHELL WRAPPERS
            </button>
            {activeFilter !== "all" && (
              <button
                onClick={() => setActiveFilter("all")}
                className="px-6 py-4 text-[10px] font-bold tracking-widest border-2 border-white bg-white text-black hover:bg-[#E60000] hover:text-white transition-all uppercase"
              >
                CLEAR
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Repo Cards Grid */}
      <section className="border-b-2 border-white bg-[#0A0A0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex items-center justify-between mb-8">
            <p className="text-[10px] font-mono text-[#71717A] tracking-widest uppercase">
              {filteredRepos.length} REPOSITOR
              {filteredRepos.length === 1 ? "Y" : "IES"} FOUND
            </p>
          </div>

          {filteredRepos.length === 0 ? (
            <div className="border-2 border-white bg-[#141417] p-10 text-center shadow-[8px_8px_0px_0px_#E60000]">
              <p className="font-mono text-[#71717A] text-[10px] uppercase">
                NO REPOSITORIES MATCH YOUR SEARCH.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveFilter("all");
                }}
                className="mt-4 px-6 py-3 text-[10px] font-bold tracking-widest border-2 border-[#E60000] bg-[#E60000] text-white hover:shadow-[4px_4px_0px_0px_#FFFFFF] transition-all uppercase font-mono"
              >
                RESET FILTERS
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Pinned featured card */}
              {featured.map((repo) => (
                <RepoCardComponent key={repo.name} repo={repo} />
              ))}
              {/* Regular cards */}
              {regular.map((repo) => (
                <RepoCardComponent key={repo.name} repo={repo} />
              ))}
            </div>
          )}

          <div className="mt-10 text-center">
            <Link
              to="/dashboard/submit"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#E60000] text-white font-bold text-[10px] tracking-widest border-2 border-[#E60000] hover:shadow-[8px_8px_0px_0px_#FFFFFF] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all font-mono uppercase"
            >
              <BookOpen className="h-5 w-5" />
              START YOUR PROPOSAL
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
