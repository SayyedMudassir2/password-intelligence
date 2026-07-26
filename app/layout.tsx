import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// 1. Optimize Google Fonts (Zero Layout Shift)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

// 2. Viewport Configuration (Responsive & Mobile UX)
export const viewport: Viewport = {
  themeColor: "#020617", // Matches slate-950
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// 3. Application Metadata & SEO Architecture
export const metadata: Metadata = {
  title: {
    default: "Password Intelligence & Breach Analyzer",
    template: "%s | Security Tools",
  },
  description:
    "Portfolio-grade password strength analyzer built with Next.js, TypeScript, zxcvbn pattern detection, and $k$-Anonymity breach lookup.",
  authors: [{ name: "Sayyed Mudassir", url: "https://sayyed-mudassir.vercel.app" }],
  keywords: [
    "Password Analyzer",
    "zxcvbn",
    "k-Anonymity",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "Cybersecurity",
  ],
  openGraph: {
    title: "Password Intelligence & Breach Analyzer",
    description:
      "Evaluate password entropy and audit leaked credentials using client-side $k$-Anonymity zero-knowledge lookups.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Password Intelligence & Breach Analyzer",
    description:
      "Real-time client-side password entropy analysis and $k$-Anonymity breach check.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark antialiased`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}