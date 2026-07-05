"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Github, Linkedin, Menu, X, FileDown } from "lucide-react";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll Progress indicator setup
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Track scrolling to toggle navbar border/background intensity
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Reset mobile menu if viewport resized to desktop breakpoint
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Scroll Spy: track active section based on scroll offset
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -60% 0px", // Trigger when section occupies the upper-middle window space
      threshold: 0,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    NAV_LINKS.forEach((link) => {
      const element = document.getElementById(link.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? "glassmorphism-nav shadow-lg" : "bg-transparent"
        }`}
      >
        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#10B981] to-[#06B6D4] origin-left"
          style={{ scaleX }}
        />

        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-1 font-mono text-xl font-bold tracking-wider select-none focus:outline-none"
            suppressHydrationWarning={true}
          >
            <span className="text-[#10B981]">&lt;</span>
            <span className="text-white">NA</span>
            <span className="text-[#06B6D4]">/&gt;</span>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative py-1 text-sm font-medium transition-colors focus:outline-none cursor-pointer ${
                  activeSection === link.id ? "text-[#10B981]" : "text-[#94A3B8] hover:text-white"
                }`}
                suppressHydrationWarning={true}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#10B981]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Socials & Resume CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://github.com/nachiiket77"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#94A3B8] hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/nachiket-ajmera"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#94A3B8] hover:text-[#06B6D4] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#10B981]/30 bg-[#10B981]/5 text-xs font-semibold text-[#10B981] hover:bg-[#10B981]/15 transition-all duration-300 shadow-glow-green/10"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 rounded bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle Menu"
            suppressHydrationWarning={true}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 md:hidden bg-[#0B0F17]/95 backdrop-blur-md flex flex-col justify-center p-8 border-l border-white/5">
          <nav className="flex flex-col gap-6 text-center">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-xl font-medium transition-colors ${
                  activeSection === link.id ? "text-[#10B981]" : "text-[#94A3B8] hover:text-white"
                }`}
                suppressHydrationWarning={true}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="mt-12 flex flex-col items-center gap-6">
            <div className="flex gap-6">
              <a
                href="https://github.com/nachiiket77"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#94A3B8] hover:text-white transition-colors"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/nachiket-ajmera"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#94A3B8] hover:text-[#06B6D4] transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
            <a
              href="#"
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#10B981]/30 bg-[#10B981]/5 text-sm font-semibold text-[#10B981]"
            >
              <FileDown className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
