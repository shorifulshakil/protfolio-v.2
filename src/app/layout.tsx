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
  title: "Shoriful Shakil | Flutter Developer",
  description: "Portfolio of Shoriful Shakil, a beginner Flutter Developer specializing in Dart, Flutter, and mobile app development. View projects, skills, and download resume.",
  keywords: [
    "Flutter Developer",
    "Dart Developer",
    "Mobile App Developer",
    "Data Analyst",
    "MongoDB",
    "Web Developer Portfolio",
    "Front-End Developer",
  ],
  authors: [{ name: "Shoriful Shakil" }],
  openGraph: {
    title: "Shoriful Shakil | Flutter Developer Portfolio",
    description: "Portfolio of Shoriful Shakil, a beginner Flutter Developer. Explore clean mobile applications.",
    type: "website",
    locale: "en_US",
    siteName: "Shoriful Shakil Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shoriful Shakil | Flutter Developer",
    description: "Portfolio of Shoriful Shakil, a beginner Flutter Developer.",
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
