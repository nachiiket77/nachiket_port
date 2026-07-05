"use client";

import { useState, useEffect } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import CursorGlow from "@/components/CursorGlow";
import CommandPalette from "@/components/CommandPalette";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import GithubStats from "@/components/GithubStats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  // Disable scroll while loading terminal is booting
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  return (
    <>
      {/* Boot terminal loader */}
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {/* Global premium effects */}
      <CursorGlow />
      <CommandPalette />

      {/* Core Portfolio Assembly */}
      <div className={`transition-opacity duration-700 ${isLoading ? "opacity-0" : "opacity-100"}`}>
        <Navbar />
        <main className="relative flex flex-col w-full min-h-screen">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <GithubStats />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
