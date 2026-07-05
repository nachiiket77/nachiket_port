"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

interface TimelineItem {
  type: "experience" | "education";
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  bullets: string[];
}

const TIMELINE_DATA: TimelineItem[] = [
  {
    type: "experience",
    title: "Web Development Intern",
    organization: "Cognifyz Technologies",
    location: "Remote",
    period: "June 2024 - July 2024",
    description: "Worked as a frontend and integration developer on responsive, modern web applications.",
    bullets: [
      "Developed high-performance web applications using HTML5, CSS3, JavaScript, and Tailwind CSS.",
      "Collaborated on API integrations to connect frontend UI layouts with backend data sources.",
      "Engineered clean modular user interface components improving maintainability and styling continuity.",
      "Optimized assets and page load performance for a better overall user experience.",
    ],
  },
  {
    type: "education",
    title: "Bachelor of Engineering (B.E) in Information Technology",
    organization: "Bharati Vidyapeeth's College of Engineering",
    location: "Navi Mumbai, MH, India",
    period: "2022 - 2027",
    description: "Currently pursuing an undergraduate engineering degree focused on network structures, algorithms, databases, and secure computing architectures.",
    bullets: [
      "Specializing in Cybersecurity applications, Threat Assessments, and Secure Software Development.",
      "Maintained a solid theoretical foundation in CCNA Routing Protocols and Security Automations.",
      "Active participant in tech symposiums, CTF vulnerability workshops, and full-stack software hackathons.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#0B0F17]/95 relative overflow-hidden">
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-brand-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-mono text-[#06B6D4] uppercase tracking-widest mb-2">
            04. Progression
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-3">
            Experience & Education
            <div className="h-[1px] bg-white/10 flex-grow max-w-[200px]" />
          </h2>
        </div>

        {/* Timeline container */}
        <div className="relative border-l border-white/10 ml-4 md:ml-6 pl-8 md:pl-10 space-y-12">
          {TIMELINE_DATA.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Chronological Indicator Node Icon */}
              <div className={`absolute -left-[53px] md:-left-[61px] top-1.5 p-2 rounded-full border border-white/15 bg-[#161D2C] text-glow-green transition-colors duration-300 group-hover:border-brand-primary/50 group-hover:bg-brand-bg`}>
                {item.type === "experience" ? (
                  <Briefcase className="w-4 h-4 text-brand-primary" />
                ) : (
                  <GraduationCap className="w-4 h-4 text-brand-secondary" />
                )}
              </div>

              {/* Glassmorphic item card */}
              <div className="p-6 bg-[#161D2C]/40 border border-white/5 rounded-xl glassmorphism transition-all duration-300 hover:border-white/10 hover:shadow-xl">
                {/* Meta details */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <div>
                    <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold tracking-wider uppercase mb-2 ${
                      item.type === "experience" 
                        ? "bg-brand-primary/10 text-brand-primary border border-brand-primary/20" 
                        : "bg-brand-secondary/10 text-brand-secondary border border-brand-secondary/20"
                    }`}>
                      {item.type}
                    </span>
                    <h3 className="text-lg font-bold text-white tracking-wide">{item.title}</h3>
                    <p className="text-sm font-medium text-white/80">{item.organization}</p>
                    <p className="text-xs text-text-secondary">{item.location}</p>
                  </div>
                  
                  <div className="flex items-center gap-1.5 text-xs text-[#06B6D4] font-mono sm:self-start bg-[#161D2C]/80 border border-white/5 px-2.5 py-1 rounded">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.period}</span>
                  </div>
                </div>

                <p className="text-text-secondary text-sm leading-relaxed mb-4 italic">
                  {item.description}
                </p>

                {/* Key items list */}
                <ul className="space-y-2 text-xs sm:text-sm text-[#94A3B8] font-sans">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-primary/60 mt-2 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive line path glowing effect overlay */}
              <div className="absolute inset-y-0 -left-[53px] md:-left-[61px] w-[2px] bg-transparent group-hover:bg-gradient-to-b group-hover:from-brand-primary group-hover:to-transparent pointer-events-none transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
