import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bibek Kumar Chaudhary | MERN Stack & Next.js Developer",
  description: "Portfolio of Bibek Kumar Chaudhary, a beginner MERN Stack & Next.js Developer specializing in React, TypeScript, Node.js, and MongoDB. View projects, skills, and download resume.",
  keywords: [
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "MongoDB",
    "Web Developer Portfolio",
    "Front-End Developer",
    "Full-Stack Developer"
  ],
  authors: [{ name: "Bibek Kumar Chaudhary" }],
  openGraph: {
    title: "Bibek Kumar Chaudhary | MERN Stack & Next.js Developer Portfolio",
    description: "Portfolio of Bibek Kumar Chaudhary, a beginner MERN Stack & Next.js Developer. Explore clean full-stack web applications.",
    type: "website",
    locale: "en_US",
    siteName: "Bibek Kumar Chaudhary Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bibek Kumar Chaudhary | MERN Stack & Next.js Developer",
    description: "Portfolio of Bibek Kumar Chaudhary, a beginner MERN Stack & Next.js Developer.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true} className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans min-h-screen bg-background text-foreground transition-colors duration-300 antialiased`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
