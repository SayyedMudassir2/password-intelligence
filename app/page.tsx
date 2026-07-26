import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import { PasswordAnalyzer } from "@/components/PasswordAnalyzer";

export const metadata: Metadata = {
  title: `${portfolioData.developer.name} | ${portfolioData.developer.title}`,
  description: portfolioData.developer.bio,
  keywords: [
    "Frontend Engineer",
    "Design System Lead",
    "Password Intelligence",
    "Next.js App Router",
    "React 19",
    "k-Anonymity",
    "Cybersecurity Frontend",
  ],
  authors: [{ name: portfolioData.developer.name }],
  openGraph: {
    title: `${portfolioData.developer.name} - ${portfolioData.developer.title}`,
    description: portfolioData.developer.bio,
    type: "website",
    locale: "en_US",
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioData.developer.name,
    jobTitle: portfolioData.developer.title,
    description: portfolioData.developer.bio,
    address: {
      "@type": "PostalAddress",
      addressLocality: portfolioData.developer.location,
    },
  };

  const REPO_URL = "https://github.com/SayyedMudassir2/password-intelligence.git";

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      {/* Schema.org JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Dynamic Background Mesh Effect */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))] pointer-events-none" />

      {/* Primary Container */}
      <div className="relative z-10 container mx-auto px-4 py-12 md:py-20 grow flex flex-col items-center max-w-6xl space-y-24">

        {/* Interactive Analyzer Showcase Section */}
        <section id="interactive-demo" className="w-full max-w-2xl scroll-mt-20">
          <div className="p-1 rounded-2xl bg-linear-to-b from-indigo-500/30 via-slate-800/40 to-slate-900/10 backdrop-blur-xl shadow-2xl">
            <div className="bg-slate-950/90 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-slate-100">Live Cryptographic Tool</h2>
                  <p className="text-xs text-slate-400">Evaluates password entropy & zero-knowledge breaches</p>
                </div>

                {/* Header Actions */}
                <div className="flex items-center gap-2">
                  <a
                    href={REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 text-[10px] font-mono uppercase bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 rounded-md transition-colors flex items-center gap-1"
                  >
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    Source
                  </a>
                  <span className="px-2.5 py-1 text-[10px] font-mono uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md">
                    Active Widget
                  </span>
                </div>
              </div>

              <PasswordAnalyzer />
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 py-8 text-center text-xs text-slate-500 space-y-2">
        <p>Built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion & Web Crypto API.</p>
        <p>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-300 underline underline-offset-4 transition-colors"
          >
            View Source Code on GitHub
          </a>
        </p>
        <p>© {new Date().getFullYear()} {portfolioData.developer.name}. All rights reserved.</p>
      </footer>
    </main>
  );
}