"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  "SYSTEM: Booting portfolio kernel...",
  "SEC_NET: Establishing encrypted handshake...",
  "DB_CONN: Connecting to nachiket_port_db (postgres)... OK",
  "AI_ENGINE: Initializing Scikit-Learn RAG models...",
  "SEC_SCAN: Running VAPT assessment on local modules... 0 warnings",
  "SYS_MON: Loading Python and JavaScript modules...",
  "ENV_LOAD: Binding assets and full-stack components...",
  "AUTH: Access granted. Welcome, Recruiter.",
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Add logs progressively
    let logIndex = 0;
    const logInterval = setInterval(() => {
      if (logIndex < BOOT_LOGS.length) {
        setLogs((prev) => [...prev, BOOT_LOGS[logIndex]]);
        logIndex++;
      } else {
        clearInterval(logInterval);
      }
    }, 250);

    // Progress bar counter
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 500); // Allow fadeout animation to finish
          }, 400);
          return 100;
        }
        // Random incremental steps
        const increment = Math.floor(Math.random() * 15) + 8;
        return Math.min(prev + increment, 100);
      });
    }, 100);

    return () => {
      clearInterval(logInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20, transition: { duration: 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col justify-center items-center bg-[#0B0F17] font-mono text-[#10B981] p-6 selection:bg-[#10B981]/20 selection:text-[#10B981]"
        >
          {/* Futuristic corner elements */}
          <div className="absolute top-8 left-8 w-8 h-8 border-t-2 border-l-2 border-[#10B981]/40" />
          <div className="absolute top-8 right-8 w-8 h-8 border-t-2 border-r-2 border-[#10B981]/40" />
          <div className="absolute bottom-8 left-8 w-8 h-8 border-b-2 border-l-2 border-[#10B981]/40" />
          <div className="absolute bottom-8 right-8 w-8 h-8 border-b-2 border-r-2 border-[#10B981]/40" />

          <div className="w-full max-w-2xl bg-[#161D2C]/60 border border-white/5 rounded-lg p-6 glassmorphism shadow-2xl">
            {/* Window header */}
            <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-xs text-white/40 ml-2">secure_session_terminal.sh</span>
              </div>
              <span className="text-xs text-[#06B6D4] animate-pulse">● ONLINE</span>
            </div>

            {/* Terminal logs list */}
            <div className="h-64 overflow-y-auto mb-6 scrollbar-thin text-sm flex flex-col gap-1.5 scroll-smooth">
              {logs.map((log, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                  className="leading-relaxed"
                >
                  <span className="text-[#06B6D4] select-none">➜</span>{" "}
                  <span className={log.startsWith("SYSTEM") ? "text-white" : log.includes("SUCCESS") || log.includes("AUTH") ? "text-emerald-400" : "text-[#94A3B8]"}>
                    {log}
                  </span>
                </motion.div>
              ))}
              <div className="w-1.5 h-4 bg-[#10B981] animate-blink" />
            </div>

            {/* Bottom percentage & progress bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs text-white/50">
                <span>CONNECTING CORE MODULES</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#10B981] to-[#06B6D4]"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeInOut" }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
