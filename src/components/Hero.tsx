"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, ArrowRight, ShieldCheck, Cpu } from "lucide-react";

const ROLES = [
  "Python Developer",
  "Cybersecurity Enthusiast",
  "AI Developer",
  "Full Stack Developer",
  "VAPT Learner",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Custom typewriter typing speed constants
  const TYPING_SPEED = 100;
  const DELETING_SPEED = 50;
  const DELAY_BETWEEN = 2000;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = ROLES[roleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayText((prev) => prev.slice(0, -1));
      }, DELETING_SPEED);
    } else {
      timer = setTimeout(() => {
        setDisplayText((prev) => currentFullText.slice(0, prev.length + 1));
      }, TYPING_SPEED);
    }

    // Handle switching states (done typing / done deleting)
    if (!isDeleting && displayText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), DELAY_BETWEEN);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-brand-bg select-none"
    >
      {/* Animated radar grid container in background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 z-0 pointer-events-none" />
      
      {/* Radar sweeping scan animation effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-brand-primary/5 rounded-full z-0 pointer-events-none md:block hidden">
        <div className="absolute inset-0 border border-brand-secondary/5 rounded-full scale-75" />
        <div className="absolute inset-0 border border-white/5 rounded-full scale-50" />
        {/* Sweeping line */}
        <div className="absolute top-0 bottom-0 left-1/2 right-0 bg-gradient-to-r from-transparent to-brand-primary/3 origin-left animate-radar-scan rounded-tr-full rounded-br-full" />
      </div>

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-brand-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-brand-secondary/5 blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center z-10">
        {/* Intro Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-[#161D2C]/80 backdrop-blur-md text-xs font-mono text-brand-primary mb-6"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>VAPT Learner & AI Developer</span>
        </motion.div>

        {/* Greeting & Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-4"
        >
          <span className="text-text-secondary font-mono font-medium text-lg sm:text-2xl block mb-2">
            Hi, I&apos;m
          </span>
          <span className="bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            Nachiket
          </span>
        </motion.h1>

        {/* Typewriter role banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-10 sm:h-12 mb-6 flex justify-center items-center font-mono text-xl sm:text-3xl text-brand-primary font-semibold text-glow-green"
        >
          <span>{displayText}</span>
          <span className="ml-1 inline-block w-1.5 h-6 bg-brand-primary animate-blink" />
        </motion.div>

        {/* Headline & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-4 max-w-2xl mx-auto mb-10"
        >
          <h2 className="text-lg sm:text-xl font-semibold text-white/90">
            Certified Cybersecurity Professional & Full-Stack Developer
          </h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            B.E Information Technology student at Bharati Vidyapeeth&apos;s College of Engineering, Navi Mumbai.
            Passionate about building secure, scalable applications and leveraging AI to solve real-world cybersecurity challenges.
          </p>
        </motion.div>

        {/* Buttons and Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <button
            onClick={() => handleScrollTo("projects")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-sm font-semibold text-brand-bg hover:opacity-90 transition-all duration-300 shadow-glow-green/10"
            suppressHydrationWarning={true}
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => handleScrollTo("contact")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/10 bg-white/5 text-sm font-semibold text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
            suppressHydrationWarning={true}
          >
            <span>Contact Me</span>
          </button>
        </motion.div>

        {/* Floating Social Handles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center justify-center gap-6 text-[#94A3B8]"
        >
          <a
            href="https://github.com/nachiiket77"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs sm:text-sm hover:text-white transition-colors"
          >
            <Github className="w-4 h-4" />
            <span className="font-mono">github/nachiiket77</span>
          </a>
          <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
          <a
            href="https://www.linkedin.com/in/nachiket-ajmera"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs sm:text-sm hover:text-[#06B6D4] transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            <span className="font-mono">linkedin/nachiket-ajmera</span>
          </a>
        </motion.div>
      </div>

      {/* Floating abstract terminal details decoration */}
      <div className="absolute bottom-8 left-8 text-[10px] font-mono text-white/15 max-w-xs md:block hidden space-y-1">
        <p>sys.platform: win32</p>
        <p>python.version: 3.11.4</p>
        <p>ai.models: RandomForest, TF-IDF</p>
      </div>
      
      <div className="absolute bottom-8 right-8 text-[10px] font-mono text-white/15 md:block hidden space-y-1 text-right">
        <p>status: 0 active incidents</p>
        <p>node: v22.12.0</p>
        <p>vapt: OWASP Top 10 mapped</p>
      </div>
    </section>
  );
}
