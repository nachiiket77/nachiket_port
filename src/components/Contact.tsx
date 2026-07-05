"use client";

import React, { useState } from "react";
import { Mail, Github, Linkedin, Send, Sparkles, AlertCircle, MessageCircle } from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation checks
    if (!formData.name.trim()) return setErrorMsg("Name field is required.");
    if (!formData.email.trim()) return setErrorMsg("Email field is required.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      return setErrorMsg("Please provide a valid email address.");
    }
    if (!formData.subject.trim()) return setErrorMsg("Subject field is required.");
    if (!formData.message.trim()) return setErrorMsg("Message field is required.");

    setIsLoading(true);

    try {
      // Simulate API network latency (1.5 seconds)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Trigger premium confetti explosion
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#10B981", "#06B6D4", "#059669", "#0891b2"],
      });

      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    } catch {
      setErrorMsg("An error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0B0F17]/95 relative overflow-hidden select-none">
      {/* Decorative glows */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-mono text-[#10B981] uppercase tracking-widest mb-2">
            06. Communications
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-3">
            Contact Me
            <div className="h-[1px] bg-white/10 flex-grow max-w-[200px]" />
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details (Left Column) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white tracking-wide mb-3">
                Let&apos;s Build Something Secure Together
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed font-sans">
                Whether you have an upcoming project, are looking for full-stack secure application development,
                interested in VAPT security audits, or just want to chat about AI models — drop me a message!
              </p>
            </div>

            {/* Communication details list */}
            <div className="space-y-4">
              <a
                href="mailto:nachiket.ajmera@email.com" // Placeholder email, let's keep mailto link clean
                className="flex items-center gap-4 p-4 rounded-lg bg-[#161D2C]/40 border border-white/5 hover:border-brand-primary/20 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 group-hover:scale-105 transition-transform duration-300 text-brand-primary">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-white/30 tracking-wider">Email Address</p>
                  <p className="text-sm font-semibold text-white/90 font-mono">nachiket.ajmera@gmail.com</p>
                </div>
              </a>

              <a
                href="https://github.com/nachiiket77"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-lg bg-[#161D2C]/40 border border-white/5 hover:border-brand-primary/20 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 group-hover:scale-105 transition-transform duration-300 text-[#94A3B8]">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-white/30 tracking-wider">GitHub Username</p>
                  <p className="text-sm font-semibold text-white/90 font-mono">github.com/nachiiket77</p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/nachiket-ajmera"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-lg bg-[#161D2C]/40 border border-white/5 hover:border-[#06B6D4]/30 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 group-hover:scale-105 transition-transform duration-300 text-[#06B6D4]">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-white/30 tracking-wider">LinkedIn Handle</p>
                  <p className="text-sm font-semibold text-white/90 font-mono">linkedin.com/in/nachiket-ajmera</p>
                </div>
              </a>

              <a
                href="https://wa.me/918104483092"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-lg bg-[#161D2C]/40 border border-white/5 hover:border-brand-primary/20 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 group-hover:scale-105 transition-transform duration-300 text-brand-primary">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-white/30 tracking-wider">WhatsApp Contact</p>
                  <p className="text-sm font-semibold text-white/90 font-mono">+91 8104483092</p>
                </div>
              </a>
            </div>
          </div>

          {/* Interactive message form (Right Column) */}
          <div className="lg:col-span-7 bg-[#161D2C]/40 border border-white/5 rounded-xl p-6 md:p-8 glassmorphism shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Form Validation alerts */}
              {errorMsg && (
                <div className="flex items-center gap-2 p-3.5 rounded-lg border border-red-500/20 bg-red-500/5 text-xs text-red-400 font-mono">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {success && (
                <div className="flex items-center gap-2 p-3.5 rounded-lg border border-brand-primary/20 bg-brand-primary/5 text-xs text-emerald-400 font-mono">
                  <Sparkles className="w-4 h-4 flex-shrink-0 animate-bounce" />
                  <span>Secure transmission received! We will connect shortly.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-mono text-[#94A3B8]">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-black/35 border border-white/10 outline-none text-[#F8FAFC] placeholder-white/20 text-sm focus:border-brand-primary/30 transition-all font-sans"
                    placeholder="John Doe"
                    suppressHydrationWarning={true}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-mono text-[#94A3B8]">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-black/35 border border-white/10 outline-none text-[#F8FAFC] placeholder-white/20 text-sm focus:border-brand-primary/30 transition-all font-sans"
                    placeholder="john@example.com"
                    suppressHydrationWarning={true}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-mono text-[#94A3B8]">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-black/35 border border-white/10 outline-none text-[#F8FAFC] placeholder-white/20 text-sm focus:border-brand-primary/30 transition-all font-sans"
                  placeholder="Security audit / Project discussion"
                  suppressHydrationWarning={true}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-mono text-[#94A3B8]">Message Body</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-black/35 border border-white/10 outline-none text-[#F8FAFC] placeholder-white/20 text-sm focus:border-brand-primary/30 transition-all resize-none font-sans"
                  placeholder="Tell me about your build specs..."
                  suppressHydrationWarning={true}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary hover:opacity-95 text-brand-bg font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-glow-green/10 disabled:opacity-50 disabled:cursor-not-allowed"
                suppressHydrationWarning={true}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-brand-bg border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
