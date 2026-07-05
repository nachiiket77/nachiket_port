"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, Code, Globe, Brain, Database, Terminal as TerminalIcon } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Cybersecurity",
    icon: <Shield className="w-5 h-5" />,
    color: "text-emerald-400 border-emerald-500/25 bg-emerald-500/5",
    skills: ["VAPT", "Network Security", "Threat Analysis", "Kali Linux", "Cloud Security", "CCNA", "OWASP", "Security Automation"],
  },
  {
    title: "Programming",
    icon: <Code className="w-5 h-5" />,
    color: "text-[#06B6D4] border-cyan-500/25 bg-cyan-500/5",
    skills: ["Python", "C", "C++", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Web Development",
    icon: <Globe className="w-5 h-5" />,
    color: "text-blue-400 border-blue-500/25 bg-blue-500/5",
    skills: ["React", "Next.js", "Node.js", "Express", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "AI & ML",
    icon: <Brain className="w-5 h-5" />,
    color: "text-purple-400 border-purple-500/25 bg-purple-500/5",
    skills: ["Machine Learning", "Scikit-Learn", "LLM", "RAG", "Prompt Engineering"],
  },
  {
    title: "Database & Cloud",
    icon: <Database className="w-5 h-5" />,
    color: "text-amber-400 border-amber-500/25 bg-amber-500/5",
    skills: ["PostgreSQL", "Supabase", "Google Cloud", "Vercel", "Git", "GitHub", "Streamlit"],
  },
];

interface CommandResponse {
  command: string;
  output: React.ReactNode;
}

export default function Skills() {
  const [terminalHistory, setTerminalHistory] = useState<CommandResponse[]>([
    {
      command: "welcome",
      output: (
        <div className="space-y-1.5 text-xs sm:text-sm">
          <p className="text-brand-primary">Nachiket Portfolio Tech-Stack Shell v1.0.0</p>
          <p className="text-[#94A3B8]">Type <span className="text-white font-semibold">&apos;help&apos;</span> to list available commands or click the shortcut buttons below.</p>
        </div>
      ),
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom of terminal logs
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalHistory]);

  const handleCommandRun = (cmdText: string) => {
    const cleanCmd = cmdText.trim().toLowerCase();
    if (!cleanCmd) return;

    let responseNode: React.ReactNode = null;

    switch (cleanCmd) {
      case "help":
        responseNode = (
          <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
            <p className="text-white"><span className="text-brand-primary font-bold">help</span> - Show this helper screen</p>
            <p className="text-white"><span className="text-brand-primary font-bold">skills</span> - List all tech-stack domains</p>
            <p className="text-white"><span className="text-brand-primary font-bold">cyber</span> - Output Cybersecurity skills</p>
            <p className="text-white"><span className="text-brand-primary font-bold">programming</span> - Output Programming skills</p>
            <p className="text-white"><span className="text-brand-primary font-bold">web</span> - Output Web Dev skills</p>
            <p className="text-white"><span className="text-brand-primary font-bold">ai</span> - Output Machine Learning & AI skills</p>
            <p className="text-white"><span className="text-brand-primary font-bold">cloud</span> - Output Database & Cloud skills</p>
            <p className="text-white"><span className="text-brand-primary font-bold">neofetch</span> - Display Nachiket system specs</p>
            <p className="text-white"><span className="text-brand-primary font-bold">clear</span> - Clear the screen logs</p>
          </div>
        );
        break;
      case "skills":
        responseNode = (
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="text-white font-bold">Available Technology Domains:</p>
            <p className="text-[#94A3B8]">➜ cybersecurity, programming, web, ai, cloud</p>
            <p className="text-[#94A3B8]">Type any domain name directly as a command (e.g. &apos;cyber&apos;) to list details.</p>
          </div>
        );
        break;
      case "cyber":
        responseNode = (
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="text-emerald-400 font-bold">Cybersecurity & VAPT Toolkit:</p>
            <ul className="list-disc pl-5 text-[#94A3B8] space-y-0.5">
              {SKILL_CATEGORIES[0].skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        );
        break;
      case "programming":
        responseNode = (
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="text-[#06B6D4] font-bold">Programming Languages:</p>
            <ul className="list-disc pl-5 text-[#94A3B8] space-y-0.5">
              {SKILL_CATEGORIES[1].skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        );
        break;
      case "web":
        responseNode = (
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="text-blue-400 font-bold">Web Development Stack:</p>
            <ul className="list-disc pl-5 text-[#94A3B8] space-y-0.5">
              {SKILL_CATEGORIES[2].skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        );
        break;
      case "ai":
        responseNode = (
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="text-purple-400 font-bold">AI & Machine Learning Core:</p>
            <ul className="list-disc pl-5 text-[#94A3B8] space-y-0.5">
              {SKILL_CATEGORIES[3].skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        );
        break;
      case "cloud":
        responseNode = (
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="text-amber-400 font-bold">Database, Cloud & Version Control:</p>
            <ul className="list-disc pl-5 text-[#94A3B8] space-y-0.5">
              {SKILL_CATEGORIES[4].skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        );
        break;
      case "neofetch":
        responseNode = (
          <div className="flex flex-col sm:flex-row items-start gap-4 font-mono text-xs sm:text-sm">
            <div className="text-brand-primary font-bold hidden sm:block leading-none select-none">
              <pre>{`    /\\_/\\
   ( o.o )
    > ^ <
  /  | |  \\
 (___| |___)`}</pre>
            </div>
            <div className="space-y-1">
              <p className="text-brand-primary font-bold">nachiket@security-terminal</p>
              <p className="text-white">-------------------------</p>
              <p className="text-white"><span className="text-[#06B6D4]">OS</span>: Windows 11 / Kali Linux subsystem</p>
              <p className="text-white"><span className="text-[#06B6D4]">Host</span>: Bharati Vidyapeeth&apos;s College of Eng.</p>
              <p className="text-white"><span className="text-[#06B6D4]">Kernel</span>: Information Technology (BE)</p>
              <p className="text-white"><span className="text-[#06B6D4]">Uptime</span>: 2022 - 2027 (Expected)</p>
              <p className="text-white"><span className="text-[#06B6D4]">Shell</span>: JetBrains Mono / Next.js shell</p>
              <p className="text-white"><span className="text-[#06B6D4]">Certifications</span>: CCNA Routing / VAPT Enthusiast</p>
            </div>
          </div>
        );
        break;
      case "clear":
        setTerminalHistory([]);
        setInputVal("");
        return;
      default:
        responseNode = (
          <p className="text-red-400 text-xs sm:text-sm">
            bash: command not found: {cleanCmd}. Type &apos;help&apos; for a list of commands.
          </p>
        );
    }

    setTerminalHistory((prev) => [...prev, { command: cmdText, output: responseNode }]);
    setInputVal("");
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommandRun(inputVal);
  };

  return (
    <section id="skills" className="py-24 bg-[#0B0F17]/95 relative overflow-hidden">
      {/* Decorative cyber grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-mono text-[#06B6D4] uppercase tracking-widest mb-2">
            02. Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-3">
            Technical Skills
            <div className="h-[1px] bg-white/10 flex-grow max-w-[200px]" />
          </h2>
        </div>

        {/* Dynamic Skills Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`p-6 rounded-xl border glassmorphism transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                cat.color.split(" ")[1] // extracts border-xxx or background color properties
              } flex flex-col`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2.5 rounded-lg border bg-white/5 ${cat.color.split(" ")[0]}`}>
                  {cat.icon}
                </div>
                <h3 className="text-base font-bold text-white tracking-wide">{cat.title}</h3>
              </div>

              {/* Tags Grid */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded bg-[#161D2C]/60 text-white/80 border border-white/5 font-mono text-[10px] font-medium tracking-wide"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Interactive Terminal Component */}
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between px-4 py-2.5 bg-black/50 border border-white/10 border-b-0 rounded-t-lg">
            <div className="flex items-center gap-2">
              <TerminalIcon className="w-4 h-4 text-brand-primary" />
              <span className="text-[11px] font-mono text-white/50 tracking-wider">INTERACTIVE TECH-STACK SHELL</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white/10" />
              <span className="w-2 h-2 rounded-full bg-white/10" />
              <span className="w-2 h-2 rounded-full bg-white/10" />
            </div>
          </div>

          <div
            onClick={() => inputRef.current?.focus()}
            className="bg-black/90 border border-white/10 p-6 rounded-b-lg min-h-[300px] max-h-[420px] flex flex-col overflow-y-auto cursor-text font-mono text-xs sm:text-sm text-glow-green/90 scroll-smooth shadow-glow-green/5"
          >
            {/* Command History output logs */}
            <div className="flex-grow space-y-4">
              {terminalHistory.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  {item.command !== "welcome" && (
                    <div className="flex items-center gap-1.5 text-white/60">
                      <span className="text-[#06B6D4]">guest@nachiket:~$</span>
                      <span>{item.command}</span>
                    </div>
                  )}
                  <div>{item.output}</div>
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleTerminalSubmit} className="flex items-center gap-2 mt-4 pt-4 border-t border-white/5">
              <span className="text-[#06B6D4] select-none">guest@nachiket:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="flex-grow bg-transparent border-0 outline-none p-0 text-white placeholder-emerald-800/60 focus:ring-0"
                placeholder="Type command (e.g. neofetch, cyber, ai)..."
                suppressHydrationWarning={true}
              />
            </form>
          </div>

          {/* Shortcut Quick-Run Buttons */}
          <div className="flex flex-wrap gap-2 items-center justify-center mt-4">
            <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest mr-2 select-none">QUICK COMMANDS:</span>
            {["neofetch", "cyber", "ai", "web", "programming", "cloud", "clear"].map((btnCmd) => (
              <button
                key={btnCmd}
                onClick={() => handleCommandRun(btnCmd)}
                className="px-2.5 py-1 rounded bg-[#161D2C] border border-white/5 hover:border-brand-primary/30 font-mono text-[10px] text-white/70 hover:text-white transition-all cursor-pointer"
                suppressHydrationWarning={true}
              >
                {btnCmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
