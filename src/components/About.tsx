"use client";

import { motion, Variants } from "framer-motion";
import { Shield, Brain, Laptop, GraduationCap } from "lucide-react";

export default function About() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const stats = [
    {
      icon: <GraduationCap className="w-5 h-5 text-emerald-400" />,
      title: "Education",
      desc: "B.E. Information Technology",
    },
    {
      icon: <Shield className="w-5 h-5 text-[#06B6D4]" />,
      title: "Focus",
      desc: "Cybersecurity & VAPT",
    },
    {
      icon: <Brain className="w-5 h-5 text-purple-400" />,
      title: "AI & ML",
      desc: "Intelligent Security Tools",
    },
    {
      icon: <Laptop className="w-5 h-5 text-amber-400" />,
      title: "Full-Stack",
      desc: "Python & Next.js Apps",
    },
  ];

  return (
    <section id="about" className="py-24 relative bg-[#0B0F17] overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 rounded-full bg-brand-primary/2 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-mono text-brand-primary uppercase tracking-widest mb-2">
            01. Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-3">
            About Me
            <div className="h-[1px] bg-white/10 flex-grow max-w-[200px]" />
          </h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Bio text (Left) */}
          <div className="lg:col-span-7 space-y-6">
            <motion.p
              variants={itemVariants}
              className="text-text-secondary text-base sm:text-lg leading-relaxed font-sans"
            >
              I am an Information Technology undergraduate with a strong passion for cybersecurity,
              artificial intelligence, and modern web technologies. My primary interests include
              <span className="text-white font-semibold"> Vulnerability Assessment and Penetration Testing (VAPT)</span>,
              secure software development, AI-powered security tools, and scalable full-stack applications.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-text-secondary text-base leading-relaxed font-sans"
            >
              I enjoy building practical projects that combine machine learning, cloud technologies,
              and cybersecurity to solve real-world problems. I continuously explore emerging technologies
              while strengthening my expertise in Python development, network security, and secure
              application architecture.
            </motion.p>

            {/* Quick stats grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6"
            >
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-4 rounded-lg bg-[#161D2C]/40 border border-white/5 backdrop-blur-sm hover:border-[#10B981]/20 transition-all duration-300 group"
                >
                  <div className="p-2 rounded bg-white/5 border border-white/10 group-hover:scale-105 transition-transform">
                    {stat.icon}
                  </div>
                  <div>
                    <h3 className="text-xs text-white/50 font-semibold uppercase tracking-wider mb-0.5">
                      {stat.title}
                    </h3>
                    <p className="text-sm font-medium text-white/95">{stat.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* VAPT Terminal spec board (Right) */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 w-full max-w-md mx-auto"
          >
            <div className="bg-[#161D2C]/80 border border-white/10 rounded-xl overflow-hidden glassmorphism shadow-2xl relative group">
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-black/30 border-b border-white/5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
                <span className="text-[10px] font-mono text-white/40">system_profile.py</span>
              </div>

              {/* Terminal Code content */}
              <div className="p-6 font-mono text-xs sm:text-sm text-text-secondary space-y-3 selection:bg-brand-primary/20">
                <p className="text-white/40"># Initialize developer object</p>
                <div>
                  <span className="text-[#06B6D4]">class</span>{" "}
                  <span className="text-white">Developer</span>:
                </div>
                <div className="pl-4">
                  <span className="text-[#06B6D4]">def</span>{" "}
                  <span className="text-brand-primary">__init__</span>(self):
                </div>
                <div className="pl-8 space-y-1">
                  <p>self.name = <span className="text-emerald-400">&quot;Nachiket&quot;</span></p>
                  <p>self.role = <span className="text-emerald-400">&quot;SecDevOps & AI&quot;</span></p>
                  <p>self.status = <span className="text-emerald-400">&quot;B.E Undergraduate&quot;</span></p>
                  <p>self.location = <span className="text-emerald-400">&quot;Navi Mumbai, India&quot;</span></p>
                </div>
                <p className="text-white/40 pt-2"># Cybersecurity preferences</p>
                <div className="pl-4">
                  self.focus_areas = [
                  <div className="pl-4 text-emerald-400">
                    &quot;VAPT&quot;,<br />
                    &quot;Threat Analysis&quot;,<br />
                    &quot;AI-Driven Security&quot;
                  </div>
                  ]
                </div>
                <p className="text-white/40 pt-2"># Self-evaluation logs</p>
                <div className="pl-4">
                  <span className="text-[#06B6D4]">print</span>(
                  <span className="text-emerald-400">&quot;Learning secure architectures daily.&quot;</span>
                  )
                </div>
              </div>

              {/* Glowing decorative border overlay */}
              <div className="absolute inset-0 border border-transparent rounded-xl group-hover:border-brand-primary/10 transition-colors pointer-events-none" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
