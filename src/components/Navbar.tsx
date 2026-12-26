"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const experienceItems = [
  { name: "Work Experience", href: "#experience" },
  { name: "Extracurricular", href: "#activities" },
];

const observedSections = [
  ...navItems,
  { name: "Extracurricular", href: "#activities" },
];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isExperienceOpen, setIsExperienceOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    setTimeout(() => {
      setMounted(true);
    }, 0);

    const handleScroll = () => {
      // Background blur toggle
      setScrolled(window.scrollY > 20);

      // Section highlighters
      const sections = observedSections.map((item) => {
        const el = document.querySelector(item.href);
        if (el) {
          const rect = el.getBoundingClientRect();
          return {
            id: item.href.slice(1),
            top: rect.top + window.scrollY - 120,
            bottom: rect.bottom + window.scrollY - 120,
          };
        }
        return null;
      }).filter(Boolean);

      const scrollPos = window.scrollY;
      const currentSection = sections.find(
        (sec) => sec && scrollPos >= sec.top && scrollPos < sec.bottom
      );

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); 

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    setIsExperienceOpen(false);
  };

  if (!mounted) return null;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "py-4 bg-background/70 backdrop-blur-md border-b border-border shadow-sm"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-base shadow-md group-hover:scale-105 transition-transform duration-200">
            S
          </span>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Shoriful Shakil
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive =
              activeSection === item.href.slice(1) ||
              (item.name === "Experience" && activeSection === "activities");

            if (item.name === "Experience") {
              return (
                <div key={item.name} className="relative">
                  <button
                    type="button"
                    aria-expanded={isExperienceOpen}
                    aria-haspopup="true"
                    onClick={() => setIsExperienceOpen(!isExperienceOpen)}
                    className={`relative inline-flex items-center gap-1 text-sm font-medium py-1 transition-colors duration-200 ${
                      isActive ? "text-primary" : "text-muted hover:text-foreground"
                    }`}
                  >
                    Experience
                    <ChevronDown className="w-3.5 h-3.5" />
                    {isActive && (
                      <motion.span
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                  {isExperienceOpen && (
                    <div className="absolute left-0 top-full mt-3 min-w-48 rounded-xl border border-border bg-card p-2 shadow-xl">
                      {experienceItems.map((experienceItem) => (
                        <a
                          key={experienceItem.name}
                          href={experienceItem.href}
                          onClick={() => setIsExperienceOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm text-muted hover:bg-muted/20 hover:text-foreground transition-colors"
                        >
                          {experienceItem.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.name}
                href={item.href}
                className={`text-sm font-medium relative py-1 transition-colors duration-200 ${
                  isActive ? "text-primary" : "text-muted hover:text-foreground"
                }`}
              >
                {item.name}
                {isActive && (
                  <motion.span
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Controls: Theme Switcher & Contact Button */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2.5 rounded-xl border border-border bg-card hover:bg-muted/30 text-foreground transition-all duration-200 shadow-sm"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-500 animate-pulse-slow" />
            ) : (
              <Moon className="w-4 h-4 text-violet-600" />
            )}
          </button>
          
          <a
            href="#contact"
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl text-white bg-primary hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 transition-all duration-200"
          >
            Let&apos;s Connect <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Controls & Trigger */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-xl border border-border bg-card text-foreground"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-500" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600" />
            )}
          </button>
          
          <button
            onClick={toggleMenu}
            className="p-2 rounded-xl border border-border bg-card text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden border-b border-border bg-background/95 backdrop-blur-md absolute top-full left-0 w-full overflow-hidden shadow-lg"
          >
            <div className="flex flex-col gap-4 p-6">
              {navItems.map((item) => {
                const isActive =
                  activeSection === item.href.slice(1) ||
                  (item.name === "Experience" && activeSection === "activities");

                if (item.name === "Experience") {
                  return (
                    <div key={item.name} className="border-b border-border/40 pb-2">
                      <button
                        type="button"
                        aria-expanded={isExperienceOpen}
                        onClick={() => setIsExperienceOpen(!isExperienceOpen)}
                        className={`flex w-full items-center justify-between py-2 text-base font-semibold ${
                          isActive ? "text-primary" : "text-muted hover:text-foreground"
                        }`}
                      >
                        Experience
                        <ChevronDown className="w-4 h-4" />
                      </button>
                      {isExperienceOpen && (
                        <div className="flex flex-col pl-4">
                          {experienceItems.map((experienceItem) => (
                            <a
                              key={experienceItem.name}
                              href={experienceItem.href}
                              onClick={() => {
                                setIsOpen(false);
                                setIsExperienceOpen(false);
                              }}
                              className="py-2 text-sm text-muted hover:text-foreground"
                            >
                              {experienceItem.name}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => {
                      setIsOpen(false);
                      setIsExperienceOpen(false);
                    }}
                    className={`text-base font-semibold py-2 border-b border-border/40 last:border-0 ${
                      isActive ? "text-primary" : "text-muted hover:text-foreground"
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 flex items-center justify-center gap-1.5 w-full py-3 rounded-xl text-sm font-semibold text-white bg-primary hover:bg-primary/95 transition-all duration-200"
              >
                Let&apos;s Connect <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
