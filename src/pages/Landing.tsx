import { Github, ArrowRight, BookOpen, GitFork, Swords, Shield, Terminal, Cpu, GitCommit } from "lucide-react";

function NavBar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#F4F4F0] border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="/" className="group">
            <h1 className="text-xl sm:text-2xl tracking-tighter text-black group-hover:opacity-70 transition-opacity">
              D3LTA<span className="text-[#00F0FF]">_</span>F0RK
            </h1>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: "THE CONCEPT", href: "#concept" },
              { label: "TIMELINE", href: "#timeline" },
              { label: "RULES", href: "#rules" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-bold tracking-widest text-black hover:text-[#00F0FF] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/auth"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#00F0FF] text-black font-bold text-sm tracking-widest border-4 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all"
            >
              <GitFork className="h-4 w-4" />
              FORK TEMPLATE
            </a>
          </div>

          {/* Mobile Menu Button */}
          <details className="md:hidden group">
            <summary className="flex items-center gap-2 px-4 py-3 text-sm font-bold tracking-widest border-4 border-black bg-white cursor-pointer list-none hover:bg-[#00F0FF] transition-colors">
              MENU
            </summary>
            <div className="absolute top-full left-0 right-0 bg-[#F4F4F0] border-b-4 border-black z-50 flex flex-col">
              {[
                { label: "THE CONCEPT", href: "#concept" },
                { label: "TIMELINE", href: "#timeline" },
                { label: "RULES", href: "#rules" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-6 py-4 text-sm font-bold tracking-widest border-t-4 border-black hover:bg-[#00F0FF] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/auth"
                className="flex items-center gap-2 px-6 py-4 bg-[#00F0FF] text-black font-bold text-sm tracking-widest border-t-4 border-black hover:bg-black hover:text-white transition-colors"
              >
                <GitFork className="h-4 w-4" />
                FORK TEMPLATE
              </a>
            </div>
          </details>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="max-w-5xl">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.9] tracking-tighter text-black">
            FORK THE
            <br />
            SOURCE.
            <br />
            ENGINEER
            <br />
            <span className="text-[#00F0FF] inline-block mt-2">THE DELTA.</span>
          </h2>

          <p className="mt-8 sm:mt-10 max-w-2xl text-base sm:text-lg leading-relaxed text-black/70 font-mono">
            The ultimate U18 open-source hackathon challenge. Claim an open-source
            repository, break its constraints, and rebuild it into a powerful
            Next.js native desktop application.
          </p>

          <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-4">
            <a
              href="/auth"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#00F0FF] text-black font-bold text-sm sm:text-base tracking-widest border-4 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all"
            >
              SUBMIT ROUND 1 PROPOSAL
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#concept"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-black font-mono font-bold text-sm sm:text-base tracking-wider border-4 border-black hover:bg-black hover:text-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all"
            >
              <BookOpen className="h-5 w-5" />
              EXPLORE STARTER KITS
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Formula() {
  const blocks = [
    { label: "ORIGINAL OSS REPO", icon: GitFork, color: "bg-white" },
    { label: "NEXT.JS UI SHELL", icon: Terminal, color: "bg-white" },
    { label: "NATIVE DESKTOP WRAPPER", icon: Cpu, color: "bg-white" },
  ];

  return (
    <section id="concept" className="border-b-4 border-black bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tighter text-black mb-4">
          THE FORMULA
        </h2>
        <p className="text-sm sm:text-base font-mono text-black/60 mb-10 max-w-xl">
          The technical equation that defines every D3LTA F0RK submission.
        </p>

        <div className="flex flex-col lg:flex-row items-center gap-4 sm:gap-6">
          {blocks.map((block, i) => (
            <div key={block.label} className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full lg:w-auto">
              <div className="w-full lg:w-64 h-32 sm:h-36 flex flex-col items-center justify-center gap-3 border-4 border-black bg-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow">
                <block.icon className="h-8 w-8 text-black" />
                <span className="text-xs sm:text-sm font-bold text-center leading-tight px-2 tracking-wide">
                  {block.label}
                </span>
              </div>
              {i < blocks.length - 1 && (
                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 border-4 border-black bg-black text-white shrink-0">
                  <span className="text-lg sm:text-xl font-black font-mono">+</span>
                </div>
              )}
            </div>
          ))}
          <div className="flex items-center gap-4 sm:gap-6 mt-2 lg:mt-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center border-4 border-black bg-black text-white shrink-0">
              <span className="text-lg sm:text-xl font-black font-mono">=</span>
            </div>
            <div className="w-full lg:w-72 h-32 sm:h-36 flex flex-col items-center justify-center gap-3 border-4 border-[#00F0FF] bg-[#00F0FF]/10 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow">
              <Shield className="h-8 w-8 text-black" />
              <span className="text-xs sm:text-sm font-bold text-center leading-tight px-2 tracking-wide">
                D3LTA F0RK SYSTEM
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const phases = [
    {
      label: "PHASE 1",
      title: "THE DELTA BLUEPRINT",
      tag: "ONLINE",
      details: [
        "Submit your architectural proposal analysis",
        "Identify repository limits and constraints",
        "Define your desktop feature roadmap",
        "Declare your AI guardrails and tools",
      ],
      result: "Top teams advance to the finals",
      color: "border-[#00F0FF]",
    },
    {
      label: "PHASE 2",
      title: "THE FORK EXECUTION",
      tag: "IN-PERSON",
      details: [
        "The elite showdown at the physical arena",
        "Write your Next.js application logic live",
        "Integrate native desktop APIs on the fly",
        "Defend your codebase in front of live judges",
      ],
      result: "Winners are crowned on stage",
      color: "border-black",
    },
  ];

  return (
    <section id="timeline" className="border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tighter text-black mb-4">
          THE TWO-PHASE JOURNEY
        </h2>
        <p className="text-sm sm:text-base font-mono text-black/60 mb-10 max-w-xl">
          From blueprint to battle — two rounds to prove your engineering
          mastery.
        </p>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {phases.map((phase) => (
            <div
              key={phase.label}
              className={`border-4 ${phase.color} bg-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow`}
            >
              {/* Card Header */}
              <div className="border-b-4 border-black px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold tracking-widest text-black/50">
                    {phase.label}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black tracking-tighter text-black">
                    {phase.title}
                  </h3>
                </div>
                <span className="px-3 py-1 text-[10px] font-bold tracking-widest border-2 border-black bg-black text-white">
                  {phase.tag}
                </span>
              </div>

              {/* Card Body */}
              <div className="px-6 py-6">
                <ul className="space-y-4">
                  {phase.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3">
                      <span className="mt-0.5 h-2 w-2 bg-black shrink-0" />
                      <span className="text-sm font-mono leading-relaxed text-black/80">
                        {detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer */}
              <div className="border-t-4 border-black px-6 py-3 bg-black">
                <p className="text-xs font-bold tracking-wider text-white font-mono">
                  {">"} {phase.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Rules() {
  const panels = [
    {
      title: "THE ARCHITECT RULE",
      icon: Terminal,
      description:
        "AI generation is permitted for standard layouts and component structures. Human engineering is strictly required to stitch the application logic and native bridges together.",
      rule: "AI scaffolds. You engineer.",
    },
    {
      title: "THE COMMIT INTEGRITY TEST",
      icon: GitCommit,
      description:
        "Autonomous codebase generators are banned. Code generation must happen transparently through iterative prompt workflows, evidenced by an active Git history.",
      rule: "No black-box commits.",
    },
    {
      title: "THE LIVE COMPILER DEFENSE",
      icon: Swords,
      description:
        "Judges will run an unpredictable live code review. If you can't comprehensively explain the architecture of your system, your code loses validation.",
      rule: "Know your stack. Defend it.",
    },
  ];

  return (
    <section id="rules" className="border-b-4 border-black bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tighter text-black mb-4">
          VIBE CODING GUARDRAILS
        </h2>
        <p className="text-sm sm:text-base font-mono text-black/60 mb-10 max-w-xl">
          The three laws of D3LTA F0RK. Break them and you&apos;re disqualified.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {panels.map((panel) => (
            <div
              key={panel.title}
              className="border-4 border-black bg-[#F4F4F0] hover:bg-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              {/* Panel Header */}
              <div className="border-b-4 border-black p-6 flex items-center gap-4">
                <div className="p-3 border-4 border-black bg-white">
                  <panel.icon className="h-6 w-6 text-black" />
                </div>
                <h3 className="text-sm font-black tracking-tight leading-tight">
                  {panel.title}
                </h3>
              </div>

              {/* Panel Body */}
              <div className="p-6">
                <p className="text-sm font-mono leading-relaxed text-black/70">
                  {panel.description}
                </p>
              </div>

              {/* Panel Footer */}
              <div className="border-t-4 border-black p-4 bg-black">
                <p className="text-xs font-bold tracking-wider text-[#00F0FF] font-mono">
                  {"//"} {panel.rule}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FooterSection() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <h4 className="text-sm font-black tracking-tighter text-white">
              D3LTA<span className="text-[#00F0FF]">_</span>F0RK
            </h4>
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
            <a
              href="/auth"
              className="text-xs font-mono text-white/60 hover:text-white underline underline-offset-4 transition-colors"
            >
              SIGN IN
            </a>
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

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#F4F4F0]">
      <NavBar />
      <main>
        <Hero />
        <Formula />
        <Timeline />
        <Rules />
      </main>
      <FooterSection />
    </div>
  );
}
