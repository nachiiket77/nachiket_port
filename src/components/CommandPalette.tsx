"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Home, User, Code, FolderGit, Calendar, Mail, Github, Linkedin, FileDown } from "lucide-react";

interface CommandItem {
  icon: React.ReactNode;
  label: string;
  category: string;
  action: () => void;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const navigateTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const commandItems: CommandItem[] = [
    {
      icon: <Home className="w-4 h-4 text-emerald-400" />,
      label: "Go to Home",
      category: "Navigation",
      action: () => navigateTo("home"),
    },
    {
      icon: <User className="w-4 h-4 text-emerald-400" />,
      label: "Go to About",
      category: "Navigation",
      action: () => navigateTo("about"),
    },
    {
      icon: <Code className="w-4 h-4 text-[#06B6D4]" />,
      label: "Go to Skills",
      category: "Navigation",
      action: () => navigateTo("skills"),
    },
    {
      icon: <FolderGit className="w-4 h-4 text-[#06B6D4]" />,
      label: "Go to Projects",
      category: "Navigation",
      action: () => navigateTo("projects"),
    },
    {
      icon: <Calendar className="w-4 h-4 text-[#06B6D4]" />,
      label: "Go to Experience",
      category: "Navigation",
      action: () => navigateTo("experience"),
    },
    {
      icon: <Mail className="w-4 h-4 text-purple-400" />,
      label: "Go to Contact",
      category: "Navigation",
      action: () => navigateTo("contact"),
    },
    {
      icon: <FileDown className="w-4 h-4 text-amber-400" />,
      label: "Download Resume",
      category: "Actions",
      action: () => {
        window.open("#", "_blank"); // Trigger resume download action placeholder
        setIsOpen(false);
      },
    },
    {
      icon: <Github className="w-4 h-4 text-slate-300" />,
      label: "Visit GitHub Profile",
      category: "Links",
      action: () => {
        window.open("https://github.com/nachiiket77", "_blank");
        setIsOpen(false);
      },
    },
    {
      icon: <Linkedin className="w-4 h-4 text-[#0077b5]" />,
      label: "Visit LinkedIn Profile",
      category: "Links",
      action: () => {
        window.open("https://www.linkedin.com/in/nachiket-ajmera", "_blank");
        setIsOpen(false);
      },
    },
  ];

  // Filter command list based on search string
  const filteredItems = commandItems.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setSearch("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Navigate using Keyboard arrows
  const handleKeyDownList = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    }
  };

  // Close when clicking backdrop
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Visual trigger indicator in screen bottom corner */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#161D2C]/80 border border-white/5 backdrop-blur-md text-xs text-[#94A3B8] shadow-lg pointer-events-none select-none">
        <span>Press</span>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[10px]">Ctrl</kbd>
        <span>+</span>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[10px]">K</kbd>
        <span>for palette</span>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div
            onClick={handleBackdropClick}
            className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, scale: 0.95, y: -25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -25 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="w-full max-w-xl bg-[#161D2C]/95 border border-white/10 rounded-xl overflow-hidden glassmorphism shadow-2xl flex flex-col font-sans"
            >
              {/* Search Box */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
                <Search className="w-5 h-5 text-[#94A3B8] flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a command or search..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setSelectedIndex(0);
                  }}
                  onKeyDown={handleKeyDownList}
                  className="w-full bg-transparent border-0 outline-none text-[#F8FAFC] placeholder-white/30 text-sm focus:ring-0"
                />
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-white/50 font-mono">
                  ESC
                </span>
              </div>

              {/* Commands List */}
              <div className="max-h-[330px] overflow-y-auto p-2 scrollbar-thin">
                {filteredItems.length > 0 ? (
                  <div>
                    {/* Render by Category */}
                    {Array.from(new Set(filteredItems.map((item) => item.category))).map(
                      (category) => {
                        const itemsInCategory = filteredItems.filter(
                          (item) => item.category === category
                        );
                        return (
                          <div key={category} className="mb-2 last:mb-0">
                            <h3 className="text-[10px] uppercase font-semibold text-white/30 tracking-wider px-3 py-1.5">
                              {category}
                            </h3>
                            <div className="space-y-0.5">
                              {itemsInCategory.map((item) => {
                                // Find overall index in full filteredItems list
                                const globalIndex = filteredItems.indexOf(item);
                                const isSelected = globalIndex === selectedIndex;

                                return (
                                  <button
                                    key={item.label}
                                    onClick={item.action}
                                    onMouseEnter={() => setSelectedIndex(globalIndex)}
                                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-all duration-150 ${
                                      isSelected
                                        ? "bg-white/10 text-white shadow-inner translate-x-1"
                                        : "text-[#94A3B8] hover:text-white"
                                    }`}
                                  >
                                    <span className="flex-shrink-0">{item.icon}</span>
                                    <span className="flex-grow font-medium">{item.label}</span>
                                    {isSelected && (
                                      <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1 select-none animate-pulse">
                                        ENTER ↵
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      }
                    )}
                  </div>
                ) : (
                  <div className="py-12 text-center text-[#94A3B8] text-sm">
                    No results found for &ldquo;{search}&rdquo;
                  </div>
                )}
              </div>

              {/* Palette Footer */}
              <div className="px-4 py-2 bg-black/20 border-t border-white/5 flex items-center justify-between text-[10px] text-white/40">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 rounded bg-white/10 font-mono">↑↓</kbd> Navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 rounded bg-white/10 font-mono">Enter</kbd> Select
                  </span>
                </div>
                <span>Cybersecurity & Dev Environment</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
