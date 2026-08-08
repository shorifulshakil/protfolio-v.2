"use client";

import React from "react";
import Image from "next/image";
import { Download, Sparkles, BookOpen, GraduationCap, Briefcase, Heart } from "lucide-react";

const milestones = [
  {
    icon: GraduationCap,
    title: "Education",
    desc: "BCSE(Bachelor of Computer Science and Engineering)Running",
  },
  {
    icon: Briefcase,
    title: "Career Goals",
    desc: "Seeking internship roles to deliver value in Flutter Development Area.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    desc: "Currently mastering advanced Flutter development, Dart, and mobile app design.",
  },
  {
    icon: Heart,
    title: "Passions",
    desc: "Clean component architecture, performance optimization, and accessibility.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-card/20 border-y border-border/50 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Get To Know Me
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">About Me</h2>
          <div className="h-1 w-12 bg-primary mx-auto rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Avatar/Graphics */}
          <div className="lg:col-span-5 flex justify-center">
            {/* Outer wrapper for glow + image */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 group">
              {/* Decorative glow ring — sits BEHIND the image, never overlaps it */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-full bg-gradient-to-tr from-primary via-secondary to-primary opacity-25 blur-2xl group-hover:opacity-40 transition-opacity duration-500"
              />

              {/* Image Container — z-10 keeps it above the glow */}
              <div className="relative z-10 w-full h-full rounded-full border-2 border-primary/30 bg-card overflow-hidden shadow-2xl">
                <Image
                  src="/Shakil.jpg"
                  alt="Shoriful Shakil"
                  fill
                  sizes="(max-width: 768px) 256px, 320px"
                  priority
                  quality={100}
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Right Side: Narrative */}
          <div className="lg:col-span-7 text-left">
            <h3 className="text-2xl font-bold mb-4 text-foreground">
              Junior Flutter Developer on a mission to build impactful mobile applications
            </h3>
            
            <p className="text-muted mb-6 leading-relaxed">
              I am a beginner Flutter Developer specializing in Flutter, Dart, Firebase, REST APIs, and MongoDB. I enjoy building responsive, cross-platform mobile applications with clean, user-friendly interfaces and developing secure, scalable backend services that deliver smooth and reliable user experiences.

            </p>

            <p className="text-muted mb-8 leading-relaxed">
My approach focuses on clean, modular architecture and secure coding practices. I follow best practices for state management, write reusable and maintainable code, implement proper authentication and authorization, and integrate REST APIs efficiently to build scalable, production-ready Flutter applications.
            </p>

            {/* Grid of Milestones */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {milestones.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex gap-4 items-start p-4 rounded-xl border border-border bg-card/40">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary mt-0.5 shrink-0">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-foreground mb-1">{item.title}</h4>
                      <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Resume Call-to-action */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="/resume.pdf"
                download="Shoriful_Shakil_Resume.pdf"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-primary hover:bg-primary/95 hover:shadow-lg hover:shadow-primary/20 transition-all duration-200 w-full sm:w-auto"
              >
                Download My Resume
                <Download className="w-4 h-4" />
              </a>
              <span className="text-xs text-muted">
                PDF format · 120 KB
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
