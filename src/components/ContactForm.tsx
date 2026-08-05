"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, MapPin, Calendar, Send, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Zod Schema for client-side form validation
const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters." })
    .max(50, { message: "Name must be under 50 characters." })
    .regex(/^[a-zA-Z\s]*$/, { message: "Name can only contain letters and spaces." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  subject: z
    .string()
    .min(3, { message: "Subject must be at least 3 characters." })
    .max(100, { message: "Subject must be under 100 characters." }),
  message: z
    .string()
    .min(10, { message: "Message must be at least 10 characters." })
    .max(1000, { message: "Message must be under 1000 characters." }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      reset();
    } catch (error) {
      setStatus("error");
      const err = error as Error;
      setErrorMessage(err.message || "Unable to send your message. Please try again later.");
    }
  };

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/3 left-1/10 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-10 right-1/10 w-72 h-72 rounded-full bg-accent/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold mb-3">
            <Mail className="w-3.5 h-3.5" />
            Let&apos;s Talk
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Contact Me</h2>
          <p className="text-sm text-muted">
            Have a project in mind, want to collaborate, or just want to say hi? Fill out the form below.
          </p>
          <div className="h-1 w-12 bg-primary mx-auto rounded-full mt-4" />
        </div>

        {/* Contact Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          
          {/* Left Side: Contact Information cards */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <div className="p-6 rounded-2xl border border-border bg-card/60 backdrop-blur-md">
              <h3 className="font-bold text-lg mb-6 text-foreground flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" /> Contact Details
              </h3>
              
              <div className="flex flex-col gap-6">
                
                {/* Email Info */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-xl bg-primary/15 text-primary shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-muted block mb-1">Email Address</span>
                    <a
                      href="mailto:alex.carter.dev@gmail.com"
                      className="text-sm font-semibold hover:text-primary transition-colors duration-200"
                    >
                      chaudharybivek56@gmail.com
                    </a>
                  </div>
                </div>

                {/* Location Info */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-xl bg-primary/15 text-primary shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-muted block mb-1">Location</span>
                    <span className="text-sm font-semibold text-foreground">
                      Lokanthali,Bakthapur
                    </span>
                  </div>
                </div>

                {/* Work Info */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-xl bg-primary/15 text-primary shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-muted block mb-1">Availability</span>
                    <span className="text-sm font-semibold text-foreground">
                      Fresher/Internship 
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Right Side: Validation Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-2xl border border-border bg-card shadow-sm">
              
              {/* Message status banner triggers */}
              <AnimatePresence mode="wait">
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-6 p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-start gap-3 text-left"
                  >
                    <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-bold text-sm">Message Sent!</h4>
                      <p className="text-xs mt-1 leading-relaxed">
                        Thank you for reaching out, Bibek. Your message has been sent successfully. I will get back to you shortly!
                      </p>
                    </div>
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-6 p-4 rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-start gap-3 text-left"
                  >
                    <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-bold text-sm">Submission Failed</h4>
                      <p className="text-xs mt-1 leading-relaxed">{errorMessage}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 text-left">
                
                {/* Name field */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register("name")}
                    placeholder="Ram "
                    disabled={status === "loading"}
                    className={`w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 placeholder:text-muted/60 text-sm ${
                      errors.name ? "border-rose-500 focus:ring-rose-500/20 focus:border-rose-500" : ""
                    }`}
                  />
                  {errors.name && (
                    <span className="text-[11px] text-rose-500 font-semibold mt-1.5 block">
                      {errors.name.message}
                    </span>
                  )}
                </div>

                {/* Email field */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="ram@example.com"
                    disabled={status === "loading"}
                    className={`w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 placeholder:text-muted/60 text-sm ${
                      errors.email ? "border-rose-500 focus:ring-rose-500/20 focus:border-rose-500" : ""
                    }`}
                  />
                  {errors.email && (
                    <span className="text-[11px] text-rose-500 font-semibold mt-1.5 block">
                      {errors.email.message}
                    </span>
                  )}
                </div>

                {/* Subject field */}
                <div>
                  <label htmlFor="subject" className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    {...register("subject")}
                    placeholder="Project Discussion / Freelance Hire"
                    disabled={status === "loading"}
                    className={`w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 placeholder:text-muted/60 text-sm ${
                      errors.subject ? "border-rose-500 focus:ring-rose-500/20 focus:border-rose-500" : ""
                    }`}
                  />
                  {errors.subject && (
                    <span className="text-[11px] text-rose-500 font-semibold mt-1.5 block">
                      {errors.subject.message}
                    </span>
                  )}
                </div>

                {/* Message field */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    {...register("message")}
                    placeholder="Tell me about your project or inquiry..."
                    disabled={status === "loading"}
                    className={`w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 placeholder:text-muted/60 text-sm resize-none ${
                      errors.message ? "border-rose-500 focus:ring-rose-500/20 focus:border-rose-500" : ""
                    }`}
                  />
                  {errors.message && (
                    <span className="text-[11px] text-rose-500 font-semibold mt-1.5 block">
                      {errors.message.message}
                    </span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-semibold text-white bg-primary hover:bg-primary/95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/45 disabled:bg-primary/50 shadow-md cursor-pointer hover:shadow-lg hover:shadow-primary/15"
                >
                  {status === "loading" ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
