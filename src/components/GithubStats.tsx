"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GitCommit, Flame, Award, Clock } from "lucide-react";

interface ContributionDay {
  dateString: string;
  commits: number;
  level: number;
}

// Generate mock contributions data for a standard year (53 weeks * 7 days = 371 squares)
const generateMockContributions = (): ContributionDay[] => {
  const contributions = [];
  const now = new Date(2026, 6, 5); // Current simulated user date
  
  // Set date to 371 days ago
  const startDate = new Date(now);
  startDate.setDate(startDate.getDate() - 364);

  // Helper arrays for formatting
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  for (let i = 0; i < 364; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(currentDate.getDate() + i);

    // Random commit density biased towards Python development cycles (high on weekdays, random on weekends)
    const dayOfWeek = currentDate.getDay();
    let weight = Math.random();
    if (dayOfWeek === 0 || dayOfWeek === 6) weight *= 0.4; // Weekends have fewer commits
    else weight *= 1.3; // Weekdays have more

    let level = 0; // 0: no commits, 1: 1-2, 2: 3-5, 3: 6-9, 4: 10+
    let commits = 0;

    if (weight > 0.85) {
      level = 4;
      commits = Math.floor(Math.random() * 5) + 9;
    } else if (weight > 0.6) {
      level = 3;
      commits = Math.floor(Math.random() * 4) + 5;
    } else if (weight > 0.35) {
      level = 2;
      commits = Math.floor(Math.random() * 3) + 2;
    } else if (weight > 0.15) {
      level = 1;
      commits = 1;
    }

    contributions.push({
      dateString: `${months[currentDate.getMonth()]} ${currentDate.getDate()}, ${currentDate.getFullYear()}`,
      commits,
      level, // Color density index
    });
  }
  return contributions;
};

// Generate empty placeholder grid for initial hydration to match SSR
const generateEmptyContributions = (): ContributionDay[] => {
  return Array.from({ length: 364 }, () => ({
    dateString: "",
    commits: 0,
    level: 0,
  }));
};

export default function GithubStats() {
  const [contributions, setContributions] = useState<ContributionDay[]>([]);

  useEffect(() => {
    setContributions(generateMockContributions());
  }, []);

  const displayContributions = contributions.length > 0 ? contributions : generateEmptyContributions();
  const [hoveredDay, setHoveredDay] = useState<{ dateString: string; commits: number } | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const handleMouseEnter = (e: React.MouseEvent, day: ContributionDay) => {
    if (!day.dateString) return; // Prevent tooltips on empty placeholder values
    const rect = e.currentTarget.getBoundingClientRect();
    setHoveredDay({ dateString: day.dateString, commits: day.commits });
    setTooltipPos({
      x: rect.left + window.scrollX + rect.width / 2,
      y: rect.top + window.scrollY - 36,
    });
  };

  const handleMouseLeave = () => {
    setHoveredDay(null);
  };

  const stats = [
    {
      icon: <GitCommit className="w-5 h-5 text-emerald-400" />,
      value: "1,427",
      label: "Total Commits (YTD)",
    },
    {
      icon: <Flame className="w-5 h-5 text-orange-500 animate-pulse" />,
      value: "38 days",
      label: "Current Active Streak",
    },
    {
      icon: <Award className="w-5 h-5 text-yellow-500" />,
      value: "84 days",
      label: "Longest Coding Streak",
    },
    {
      icon: <Clock className="w-5 h-5 text-[#06B6D4]" />,
      value: "22:00 - 02:00",
      label: "Peak Productive Hours",
    },
  ];

  return (
    <section className="py-24 bg-[#0B0F17] relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-mono text-[#10B981] uppercase tracking-widest mb-2">
            05. Codebase Metrics
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-3">
            GitHub Activity Dashboard
            <div className="h-[1px] bg-white/10 flex-grow max-w-[200px]" />
          </h2>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contribution Graph (Left) */}
          <div className="lg:col-span-8 p-6 bg-[#161D2C]/40 border border-white/5 rounded-xl glassmorphism flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">nachiiket77 / contributions</h3>
                  <p className="text-xs text-text-secondary">Summary of open-source development commit cycles</p>
                </div>
                <a
                  href="https://github.com/nachiiket77"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-brand-primary hover:underline"
                >
                  view github profile ➜
                </a>
              </div>

              {/* Responsive container for Contribution Blocks */}
              <div className="overflow-x-auto pb-4 scrollbar-thin">
                <div className="flex gap-[3.5px] w-max">
                  {/* We chunk contributions into 52 columns of 7 days */}
                  {Array.from({ length: 52 }).map((_, colIdx) => (
                    <div key={colIdx} className="flex flex-col gap-[3.5px]">
                      {displayContributions.slice(colIdx * 7, (colIdx + 1) * 7).map((day, rowIdx) => {
                        // Choose green intensity shades depending on level
                        let levelBg = "bg-white/5 hover:border-white/20";
                        if (day.level === 1) levelBg = "bg-emerald-950/40 text-emerald-400 hover:bg-emerald-900/60";
                        if (day.level === 2) levelBg = "bg-emerald-900/60 text-emerald-300 hover:bg-emerald-800/80";
                        if (day.level === 3) levelBg = "bg-emerald-700/80 text-emerald-100 hover:bg-emerald-600";
                        if (day.level === 4) levelBg = "bg-emerald-500 text-brand-bg hover:bg-emerald-400";

                        return (
                          <div
                            key={rowIdx}
                            onMouseEnter={(e) => handleMouseEnter(e, day)}
                            onMouseLeave={handleMouseLeave}
                            className={`w-[10.5px] h-[10.5px] rounded-[1.5px] border border-transparent transition-all cursor-pointer ${levelBg}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* Legend Footer */}
              <div className="flex items-center justify-end gap-1.5 text-[10px] text-white/40 mt-3 font-mono">
                <span>Less</span>
                <div className="w-[10px] h-[10px] bg-white/5 rounded-[1.5px]" />
                <div className="w-[10px] h-[10px] bg-emerald-950/40 rounded-[1.5px]" />
                <div className="w-[10px] h-[10px] bg-emerald-900/60 rounded-[1.5px]" />
                <div className="w-[10px] h-[10px] bg-emerald-700/80 rounded-[1.5px]" />
                <div className="w-[10px] h-[10px] bg-emerald-500 rounded-[1.5px]" />
                <span>More</span>
              </div>
            </div>
          </div>

          {/* Statistics metrics card layout (Right) */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-5 bg-[#161D2C]/40 border border-white/5 rounded-xl glassmorphism flex items-center gap-4 hover:border-brand-primary/20 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 group-hover:scale-105 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono text-white leading-none tracking-tight mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-secondary font-medium tracking-wide">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Floating Tooltip Component */}
      {hoveredDay && (
        <div
          className="fixed z-50 pointer-events-none px-3 py-1.5 rounded bg-black/95 border border-white/10 font-mono text-[10px] text-white shadow-xl -translate-x-1/2 flex flex-col items-center gap-0.5"
          style={{ left: tooltipPos.x, top: tooltipPos.y }}
        >
          <p className="font-semibold text-brand-primary">{hoveredDay.commits} {hoveredDay.commits === 1 ? "contribution" : "contributions"}</p>
          <p className="text-white/40 text-[9px]">{hoveredDay.dateString}</p>
        </div>
      )}
    </section>
  );
}
