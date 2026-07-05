import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nachiket | Cybersecurity & Full-Stack Developer",
  description: "Portfolio of Nachiket, Certified Cybersecurity Professional, Python & Full-Stack Developer specializing in VAPT, AI-powered security tools, and scalable web applications.",
  keywords: ["Cybersecurity", "Full Stack Developer", "VAPT", "Python Developer", "AI Developer", "Nachiket Ajmera"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[#0B0F17] text-[#F8FAFC] min-h-screen font-sans antialiased overflow-x-hidden selection:bg-[#10B981]/30 selection:text-[#10B981]">
        {children}
      </body>
    </html>
  );
}
