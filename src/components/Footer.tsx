"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, ArrowUp } from "lucide-react";

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#0B0F17]/98 py-10 select-none">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Copyright */}
        <div className="text-xs text-text-secondary font-mono">
          © 2026 Nachiket. All rights reserved.
        </div>

        {/* Center: Tech-Stack Attribution */}
        <div className="text-xs text-white/40 text-center font-mono">
          Built with <span className="text-[#10B981]">Next.js</span>, <span className="text-[#06B6D4]">TypeScript</span> & <span className="text-[#10B981]">Tailwind CSS</span>
        </div>

        {/* Right Side: Social links */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/nachiiket77"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/nachiket-ajmera"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-[#06B6D4] transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Floating Back-to-Top Button */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 md:right-28 z-40 p-2.5 rounded-lg border border-white/10 bg-[#161D2C]/80 hover:bg-brand-primary/10 hover:border-brand-primary/30 text-white transition-all duration-300 shadow-xl cursor-pointer"
          aria-label="Scroll to top"
          suppressHydrationWarning={true}
        >
          <ArrowUp className="w-4 h-4 text-brand-primary" />
        </button>
      )}
    </footer>
  );
}
