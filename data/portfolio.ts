export interface PortfolioData {
  developer: {
    name: string;
    title: string;
    bio: string;
    location: string;
    status: string;
    socials: { name: string; url: string; icon: string }[];
  };
}

export const portfolioData: PortfolioData = {
  developer: {
    name: "Sayyed Mudassir",
    title: "Principal Frontend Engineer & Security Architect",
    bio: "Specializing in high-performance web applications, client-side cryptography, and modern React/Next.js design systems.",
    location: "Mumbai, India (Hybrid / Remote)",
    status: "Open to High-Impact Opportunities",
    socials: [
      {
        name: "GitHub",
        url: "https://github.com/SayyedMudassir2",
        icon: "Github",
      },
      {
        name: "LinkedIn",
        url: "https://linkedin.com/in/sayyedmudassir",
        icon: "Linkedin",
      },
      {
        name: "X/Twitter",
        url: "https://x.com/muddassir_dev",
        icon: "Twitter",
      },
    ],
  },
};
