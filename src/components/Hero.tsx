"use client";

import React from "react";
import { ArrowRight, Download, Terminal } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-background"
    >
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/12 w-64 h-64 md:w-96 md:h-96 rounded-full bg-primary/10 dark:bg-primary/5 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/12 w-64 h-64 md:w-96 md:h-96 rounded-full bg-secondary/10 dark:bg-secondary/5 blur-3xl animate-pulse-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-accent/5 dark:bg-accent/3 blur-3xl" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(120,119,198,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,119,198,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Text Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold mb-6 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            Available for Opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight"
          >
            Hi, I&apos;m <span className="text-primary">Bibek Kumar Chaudhary</span>
            <br />
            Crafting Sleek <span className="gradient-text">MERN & Next.js</span> Apps
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-base md:text-lg text-muted max-w-xl mb-8 leading-relaxed"
          >
            A passionate junior developer dedicated to clean code, modular design, and robust API endpoints. Building applications with React, Next.js, Node.js, Express, and MongoDB.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-10"
          >
            <a
              href="#projects"
              className="group flex items-center justify-center gap-2 px-6 py-3.5 w-full sm:w-auto rounded-xl text-sm font-semibold text-white bg-primary hover:bg-primary/95 shadow-md hover:shadow-lg hover:shadow-primary/20 transition-all duration-200"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </a>

            <a
              href="/resume.pdf"
              download="Bibek_Kumar_Chaudhary_Resume.pdf"
              className="flex items-center justify-center gap-2 px-6 py-3.5 w-full sm:w-auto rounded-xl text-sm font-semibold border border-border bg-card hover:bg-muted/30 text-foreground transition-all duration-200"
            >
              Download Resume
              <Download className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Social Connections */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex items-center gap-4 border-t border-border/60 pt-6 w-full sm:w-auto"
          >
            <span className="text-xs font-semibold tracking-wider text-muted uppercase">
              Find me on
            </span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border border-border bg-card hover:bg-primary/5 hover:text-primary transition-all duration-200 hover:border-primary/30"
              aria-label="GitHub Profile"
            >
              <svg
                className="w-4.5 h-4.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border border-border bg-card hover:bg-primary/5 hover:text-primary transition-all duration-200 hover:border-primary/30"
              aria-label="LinkedIn Profile"
            >
              <svg
                className="w-4.5 h-4.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </motion.div>
        </div>

        {/* Right Code Block Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-5 hidden lg:block"
        >
          <div className="w-full rounded-2xl border border-border/80 bg-card/65 backdrop-blur-md overflow-hidden shadow-2xl relative">
            {/* Window controls */}
            <div className="flex items-center justify-between px-4 py-3 bg-muted/40 border-b border-border/50">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="flex items-center gap-1 text-xs text-muted font-mono">
                <Terminal className="w-3.5 h-3.5" /> developer.ts
              </span>
              <div className="w-10" />
            </div>

            {/* Code Content */}
            <pre className="p-6 font-mono text-xs leading-relaxed text-left overflow-x-auto select-none bg-code-bg">
              <code>
                <span className="text-indigo-400">const</span>{" "}
                <span className="text-teal-400">developer</span> = {"{"}
                {"\n"}  name: <span className="text-emerald-400">&quot;Bibek Kumar Chaudhary&quot;</span>,
                {"\n"}  role: <span className="text-emerald-400">&quot;MERN Stack Developer&quot;</span>,
                {"\n"}  skills: [
                {"\n"}    <span className="text-emerald-400">&quot;TypeScript&quot;</span>,{" "}
                <span className="text-emerald-400">&quot;React&quot;</span>,{" "}
                <span className="text-emerald-400">&quot;Next.js&quot;</span>,
                {"\n"}    <span className="text-emerald-400">&quot;Node.js&quot;</span>,{" "}
                <span className="text-emerald-400">&quot;Express&quot;</span>,{" "}
                <span className="text-emerald-400">&quot;MongoDB&quot;</span>
                {"\n"}  ],
                {"\n"}  passion: <span className="text-emerald-400">&quot;Clean Code & Performance&quot;</span>,
                {"\n"}  coffeeLover: <span className="text-amber-400">true</span>,
                {"\n"}  readyToCode: () =&gt; {"{"}
                {"\n"}    console.log(<span className="text-emerald-400">&quot;Let&apos;s build something amazing!&quot;</span>);
                {"\n"}  {"}"}
                {"\n"}{"}"};
              </code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
