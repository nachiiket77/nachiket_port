"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Terminal, Cpu, ArrowRight } from "lucide-react";

interface Project {
  title: string;
  description: string;
  category: ("Cybersecurity" | "Web Development" | "AI & ML")[];
  highlights: string[];
  tech: string[];
  github: string;
  live?: string;
}

const PROJECTS_DATA: Project[] = [
  {
    title: "Pashify — AI Password Security Analyzer",
    description: "An AI-powered password security platform evaluating strength via machine learning and security heuristics. Analyzes entropy, diversity, and attack patterns to classify passwords and provide intelligent recommendations via Streamlit.",
    category: ["Cybersecurity", "AI & ML"],
    highlights: ["AI-powered prediction", "ML classification", "Entropy analysis", "Interactive dashboard"],
    tech: ["Python", "Machine Learning", "Scikit-Learn", "Pandas", "Streamlit", "Cybersecurity"],
    github: "https://github.com/nachiiket77/Pashify",
    live: "https://nachiiket77-pashify-app-vw6wsy.streamlit.app/",
  },
  {
    title: "ArgusAI — AI-Powered Cybersecurity Intelligence Platform",
    description: "An intelligent cybersecurity platform combining AI with modern security practices to automate vulnerability assessment. Helps developers identify risks and generate actionable insights through an intuitive dashboard.",
    category: ["Cybersecurity", "AI & ML", "Web Development"],
    highlights: ["AI-assisted vulnerability analysis", "Automated security assessment", "Modern dashboard", "Secure architecture"],
    tech: ["Python", "FastAPI", "React", "Artificial Intelligence", "LLM", "Cybersecurity"],
    github: "https://github.com/nachiiket77/ArgusAI",
  },
];

const CATEGORIES = ["All", "Cybersecurity", "Web Development", "AI & ML"];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (selectedCategory === "All") return true;
    return project.category.includes(selectedCategory as any);
  });

  return (
    <section id="projects" className="py-24 bg-[#0B0F17] relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-brand-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-mono text-[#10B981] uppercase tracking-widest mb-2">
            03. Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-3">
            Featured Projects
            <div className="h-[1px] bg-white/10 flex-grow max-w-[200px]" />
          </h2>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-mono font-medium transition-all duration-300 cursor-pointer ${
                selectedCategory === category
                  ? "bg-brand-primary text-brand-bg font-semibold shadow-glow-green/10 border-glow-green"
                  : "bg-[#161D2C]/40 text-[#94A3B8] border border-white/5 hover:border-white/10 hover:text-white"
              }`}
              suppressHydrationWarning={true}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative flex flex-col bg-[#161D2C]/40 border border-white/5 rounded-xl overflow-hidden glassmorphism shadow-xl transition-all duration-300 hover:border-brand-primary/20 hover:shadow-2xl"
              >
                {/* Visual Header Graphic */}
                <div className="h-44 bg-black/40 border-b border-white/5 p-6 flex flex-col justify-between relative overflow-hidden select-none">
                  {/* Subtle Grid overlay for hacker vibes */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
                  
                  <div className="flex items-start justify-between z-10">
                    <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-brand-primary group-hover:scale-105 transition-transform duration-300">
                      {project.category.includes("AI & ML") ? (
                        <Cpu className="w-5 h-5 text-glow-green" />
                      ) : (
                        <Terminal className="w-5 h-5 text-glow-green" />
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-black/40 border border-white/5 text-text-secondary hover:text-white hover:border-white/20 transition-all"
                        title="View Source Code"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-black/40 border border-white/5 text-text-secondary hover:text-[#06B6D4] hover:border-[#06B6D4]/30 transition-all"
                          title="View Live Demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-brand-primary transition-colors duration-300 tracking-wide z-10">
                    {project.title.split(" — ")[0]}
                  </h3>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="text-[#94A3B8] text-sm leading-relaxed font-sans">
                      {project.description}
                    </p>

                    {/* Highlights bullet checklist */}
                    <div className="space-y-1.5">
                      <h4 className="text-[10px] uppercase font-bold text-white/30 tracking-wider">Project Highlights</h4>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                        {project.highlights.map((highlight) => (
                          <div key={highlight} className="flex items-center gap-1.5 text-xs text-white/80 font-medium">
                            <span className="w-1 h-1 rounded-full bg-brand-primary" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Tech stack badges footer */}
                  <div className="mt-8 pt-4 border-t border-white/5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-white/5 text-[#94A3B8] border border-white/5 font-mono text-[9px] sm:text-[10px]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Full card border hover glow overlay */}
                <div className="absolute inset-0 border border-transparent rounded-xl group-hover:border-brand-primary/10 transition-colors pointer-events-none" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
