import { ArrowRight, BookOpen, GitFork, Swords, Shield, Terminal, Cpu, GitCommit } from "lucide-react";
import { Link } from "react-router";

function Hero() {
  return (
    <section className="border-b-2 border-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="max-w-5xl">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-[0.9] tracking-tighter text-white uppercase">
            FORK THE
            <br />
            SOURCE.
            <br />
            ENGINEER
            <br />
            <span className="text-[#E60000] inline-block mt-2">THE DELTA.</span>
          </h2>

          <p className="mt-8 sm:mt-10 max-w-2xl text-base sm:text-lg leading-relaxed text-[#71717A] font-mono uppercase">
            The ultimate U18 open-source hackathon challenge. Claim an open-source
            repository, break its constraints, and rebuild it into a powerful
            Next.js native desktop application.
          </p>

          <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-4">
            <Link
              to="/dashboard/submit"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#E60000] text-white font-bold text-xs tracking-widest border-2 border-[#E60000] hover:shadow-[8px_8px_0px_0px_#FFFFFF] active:shadow-none active:translate-x-[8px] active:translate-y-[8px] transition-all font-mono"
            >
              SUBMIT ROUND 1 PROPOSAL
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/starter-kits"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent text-white font-mono font-bold text-xs tracking-widest border-2 border-white hover:bg-white hover:text-black hover:shadow-[8px_8px_0px_0px_#E60000] active:shadow-none active:translate-x-[8px] active:translate-y-[8px] transition-all"
            >
              <BookOpen className="h-5 w-5" />
              EXPLORE STARTER KITS
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Formula() {
  const blocks = [
    { label: "ORIGINAL OSS REPO", icon: GitFork },
    { label: "NEXT.JS UI SHELL", icon: Terminal },
    { label: "NATIVE DESKTOP WRAPPER", icon: Cpu },
  ];

  return (
    <section id="concept" className="border-b-2 border-white bg-[#0A0A0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tighter text-white mb-4 uppercase">
          THE FORMULA
        </h2>
        <p className="text-xs font-mono text-[#71717A] mb-10 max-w-xl uppercase">
          The technical equation that defines every D3LTA F0RK submission.
        </p>

        <div className="flex flex-col lg:flex-row items-center gap-4 sm:gap-6">
          {blocks.map((block, i) => (
            <div key={block.label} className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full lg:w-auto">
              <div className="w-full lg:w-64 h-32 sm:h-36 flex flex-col items-center justify-center gap-3 border-2 border-white bg-[#141417] hover:shadow-[8px_8px_0px_0px_#E60000] transition-all">
                <block.icon className="h-8 w-8 text-white" />
                <span className="text-xs font-bold text-center leading-tight px-2 tracking-wide font-mono text-white uppercase">
                  {block.label}
                </span>
              </div>
              {i < blocks.length - 1 && (
                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 border-2 border-white bg-white text-black shrink-0">
                  <span className="text-lg sm:text-xl font-black font-mono">+</span>
                </div>
              )}
            </div>
          ))}
          <div className="flex items-center gap-4 sm:gap-6 mt-2 lg:mt-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center border-2 border-white bg-white text-black shrink-0">
              <span className="text-lg sm:text-xl font-black font-mono">=</span>
            </div>
            <div className="w-full lg:w-72 h-32 sm:h-36 flex flex-col items-center justify-center gap-3 border-2 border-[#E60000] bg-[#141417] hover:shadow-[8px_8px_0px_0px_#FFFFFF] transition-all">
              <Shield className="h-8 w-8 text-[#E60000]" />
              <span className="text-xs font-bold text-center leading-tight px-2 tracking-wide font-mono text-white uppercase">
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
      color: "border-[#E60000]",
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
      color: "border-white",
    },
  ];

  return (
    <section id="timeline" className="border-b-2 border-white bg-[#0A0A0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tighter text-white mb-4 uppercase">
          THE TWO-PHASE JOURNEY
        </h2>
        <p className="text-xs font-mono text-[#71717A] mb-10 max-w-xl uppercase">
          From blueprint to battle — two rounds to prove your engineering
          mastery.
        </p>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {phases.map((phase) => (
            <div
              key={phase.label}
              className={`border-2 ${phase.color} bg-[#141417] hover:shadow-[8px_8px_0px_0px_#E60000] transition-all group`}
            >
              {/* Card Header */}
              <div className="border-b-2 border-white px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold tracking-widest text-[#71717A] font-mono">
                    {phase.label}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-tighter text-white uppercase">
                    {phase.title}
                  </h3>
                </div>
                <span className="px-3 py-1 text-[10px] font-bold tracking-widest border-2 border-white bg-white text-black font-mono">
                  {phase.tag}
                </span>
              </div>

              {/* Card Body */}
              <div className="px-6 py-6">
                <ul className="space-y-4">
                  {phase.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 bg-[#E60000] shrink-0" />
                      <span className="text-xs font-mono leading-relaxed text-[#E4E4E7] uppercase">
                        {detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer */}
              <div className="border-t-2 border-white px-6 py-3 bg-white">
                <p className="text-[10px] font-bold tracking-wider text-black font-mono uppercase">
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
    <section id="rules" className="border-b-2 border-white bg-[#0A0A0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tighter text-white mb-4 uppercase">
          VIBE CODING GUARDRAILS
        </h2>
        <p className="text-xs font-mono text-[#71717A] mb-10 max-w-xl uppercase">
          The three laws of D3LTA F0RK. Break them and you&apos;re disqualified.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {panels.map((panel) => (
            <div
              key={panel.title}
              className="border-2 border-white bg-[#141417] hover:shadow-[8px_8px_0px_0px_#E60000] transition-all"
            >
              {/* Panel Header */}
              <div className="border-b-2 border-white p-6 flex items-center gap-4">
                <div className="p-3 border-2 border-white bg-[#0A0A0C]">
                  <panel.icon className="h-6 w-6 text-[#E60000]" />
                </div>
                <h3 className="text-sm font-extrabold tracking-tight leading-tight text-white uppercase">
                  {panel.title}
                </h3>
              </div>

              {/* Panel Body */}
              <div className="p-6">
                <p className="text-xs font-mono leading-relaxed text-[#71717A] uppercase">
                  {panel.description}
                </p>
              </div>

              {/* Panel Footer */}
              <div className="border-t-2 border-white p-4 bg-white">
                <p className="text-[10px] font-bold tracking-wider text-black font-mono uppercase">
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

export default function Landing() {
  return (
    <>
      <Hero />
      <Formula />
      <Timeline />
      <Rules />
    </>
  );
}
