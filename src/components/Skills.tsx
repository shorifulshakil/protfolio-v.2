"use client";

import React, { useState } from "react";
import { Laptop, Server, Wrench, ShieldCheck, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Skill = {
  name: string;
  level: string;
  percentage: number;
};

type SkillCategory = {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  skills: Skill[];
};

const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend Development",
    icon: Laptop,
    skills: [
      { name: "React.js", level: "Advanced", percentage: 90 },
      { name: "Next.js (App Router)", level: "Advanced", percentage: 85 },
      { name: "TypeScript", level: "Intermediate", percentage: 80 },
      { name: "Tailwind CSS", level: "Advanced", percentage: 95 },
      { name: "HTML5 / CSS3", level: "Advanced", percentage: 95 },
      { name: "Redux Toolkit", level: "Beginner", percentage: 65 },
    ],
  },
  {
    id: "backend",
    label: "Backend & Database",
    icon: Server,
    skills: [
      { name: "Node.js", level: "Intermediate", percentage: 80 },
      { name: "Express.js", level: "Intermediate", percentage: 85 },
      { name: "MongoDB / Mongoose", level: "Intermediate", percentage: 75 },
      { name: "RESTful APIs", level: "Advanced", percentage: 90 },
      { name: "JWT Auth / Cookies", level: "Intermediate", percentage: 80 },
      { name: "Next.js API Routes", level: "Intermediate", percentage: 80 },
    ],
  },
  {
    id: "tools",
    label: "Tools & Utilities",
    icon: Wrench,
    skills: [
      { name: "Git & GitHub", level: "Advanced", percentage: 88 },
      { name: "VS Code", level: "Advanced", percentage: 95 },
      { name: "Postman", level: "Advanced", percentage: 90 },
      { name: "NPM / Yarn", level: "Advanced", percentage: 90 },
      { name: "Vercel / Render", level: "Intermediate", percentage: 80 },
      { name: "Zod / Hook Form", level: "Intermediate", percentage: 85 },
    ],
  },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("frontend");

  const activeCategory = skillCategories.find((cat) => cat.id === activeTab) || skillCategories[0];

  return (
    <section id="skills" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute bottom-12 left-1/12 w-64 h-64 rounded-full bg-accent/5 blur-3xl" />
      <div className="absolute top-12 right-1/12 w-64 h-64 rounded-full bg-secondary/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            My Toolbox
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Skills & Technologies</h2>
          <p className="text-sm text-muted">
            The programming languages, frameworks, and developer tools I use to bring ideas to life.
          </p>
          <div className="h-1 w-12 bg-primary mx-auto rounded-full mt-4" />
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            const isActive = activeTab === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                    : "bg-card border-border hover:bg-muted/30 text-muted hover:text-foreground"
                }`}
              >
                <Icon className="w-4.5 h-4.5" />
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="min-h-[350px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {activeCategory.skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all duration-300 shadow-sm flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-sm text-foreground flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 opacity-80" />
                        {skill.name}
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                        {skill.level}
                      </span>
                    </div>

                    <div className="w-full bg-muted/60 h-2 rounded-full overflow-hidden mt-4">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.percentage}%` }}
                        transition={{ duration: 0.8, delay: index * 0.05 }}
                        className="bg-gradient-to-r from-primary to-secondary h-full rounded-full"
                      />
                    </div>
                  </div>

                  <span className="text-[11px] text-muted text-right mt-3 block">
                    Confidence: {skill.percentage}%
                  </span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
