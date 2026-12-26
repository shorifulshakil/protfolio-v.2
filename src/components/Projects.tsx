"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ExternalLink, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: "mern" | "next" | "api";
  github: string;
  live?: string;
};

const projectsData: Project[] = [
  {
    title: "eBazarHut",
    description:
      "A modernonline shop management system built with the MERN stack, featuring a sleek UI, robust backend, and seamless user experience for efficient product management.",
    image: "/projects/ebazarhut.svg",
    tags: ["C#", "TypeScript", "Python", "PLpgSQL", ".NET Framework", "Vercel"],
    category: "next",
    github: "https://github.com/shorifulshakil/eBazarHut--C--Project",
  },
  {
    title: "UniversityBusTracking",
    description:
      "A web-based bus tracking system developed using React.js and Next.js, designed to help university students and staff track buses in real time. The system provides an easy-to-use interface for viewing bus locations, routes, schedules, and essential transportation information.",
    image: "/projects/university-bus-tracking.svg",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    category: "next",
    github: "https://github.com/shorifulshakil/UniversityBusTracking",
  },
  {
    title: "Event-Management-Project-",
    description:
      "A web-based event management system developed using PHP, MySQL, and HTML, allowing users to register, log in, browse and book events, make payments, and manage their profiles. The system also includes event management and booking-related functionalities.",
    image: "/projects/event-management.svg",
    tags: ["PHP", "MySQL", "CSS", "Vercel"],
    category: "next",
    github: "https://github.com/shorifulshakil/Event-Management-Project-",
  },
  {
    title: "Sifat-Enterprise-",
    description:
      "A system analysis and design project focused on analyzing business processes, identifying system requirements, and designing an efficient information system to improve organizational workflow and management.",
    image: "/projects/sifat-enterprise-preview.svg",
    tags: ["Java Script", "TypeScript", "PLpgSQL", "Vercel"],
    category: "next",
    github: "https://github.com/shorifulshakil/system-Analysis-project---sifat-enterprise-",
  },
];

const categories = [
  { id: "all", label: "All" },
  { id: "mern", label: "MERN Stack" },
  { id: "next", label: "Next.js & React" },
  { id: "api", label: "APIs & Backend" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const filteredProjects =
    filter === "all"
      ? projectsData
      : projectsData.filter((project) => project.category === filter);

  return (
    <section id="projects" className="py-24 bg-card/20 border-y border-border/50 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold mb-3">
            <Layers className="w-3.5 h-3.5" />
            My Portfolio
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Featured Projects</h2>
          <p className="text-sm text-muted">
            A curated selection of my work demonstrating database design, backend logic, and responsive user experiences.
          </p>
          <div className="h-1 w-12 bg-primary mx-auto rounded-full mt-4" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 cursor-pointer ${
                filter === cat.id
                  ? "bg-primary border-primary text-white shadow-md"
                  : "bg-card border-border hover:bg-muted/30 text-muted hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="min-h-[400px]">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={project.github}
                  className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all duration-300 h-full"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-muted/20">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Project Body */}
                  <div className="p-6 flex flex-col flex-grow justify-between text-left">
                    <div>
                      <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
                        {project.title}
                      </h3>
                      <p className="text-xs text-muted leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      {/* Tech Stack Badges */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-semibold px-2 py-0.5 rounded bg-muted/70 text-foreground border border-border/40"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-primary transition-colors duration-200"
                        >
                          <svg
                            className="w-4 h-4"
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
                          Code
                        </a>
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-primary transition-colors duration-200 ml-auto"
                          >
                            Live Demo <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
