import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Avery Holt — Web Experience Developer",
  description:
    "Avery Holt is a senior web developer crafting high-polish digital experiences with React, Next.js, and modern design systems.",
  keywords: [
    "web developer",
    "frontend engineer",
    "Next.js portfolio",
    "React developer",
    "UI engineer",
  ],
  authors: [{ name: "Avery Holt" }],
  openGraph: {
    title: "Avery Holt — Web Experience Developer",
    description:
      "Portfolio showcasing human-centered web experiences built with React, Next.js, and design systems.",
    url: "https://agentic-42b3ca21.vercel.app",
    siteName: "Avery Holt Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avery Holt — Web Experience Developer",
    description:
      "Product-focused web developer specializing in Next.js, React, and motion-rich interfaces.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
