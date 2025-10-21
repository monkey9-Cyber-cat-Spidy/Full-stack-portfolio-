export const links = {
  instagram: "https://www.instagram.com/not_even_monkey",
  linkedin: "https://www.linkedin.com/in/kvsmanikanta",
  leetcode: "https://leetcode.com/u/Manikanta3010/",
  portfolio: "https://chatbot-info-by-monkey.vercel.app/",
  github: "https://github.com/monkey9-Cyber-cat-Spidy",
};

export const hero = {
  tag: "Web Developer • Cybersecurity Enthusiast",
  title: "Kuncham Venkata Satya Manikanta",
  subtitle:
    "I build secure, performant, and elegant web applications with Next.js, TypeScript, and a hacker's curiosity.",
};

import type { ReactNode } from "react";

export type Social = { label: string; href: string; icon: ReactNode };
export type TechGroup = { title: string; desc: string; items: string[] };
export type Featured = { title: string; href: string; desc: string };

export const socials: Social[] = [
  {
    label: "GitHub",
    href: links.github,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.34-1.75-1.34-1.75-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.94 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.18 0 0 1-.32 3.29 1.23a11.4 11.4 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.76.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.64-5.48 5.93.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.83.58A12 12 0 0 0 12 .5Z"/></svg>
    ),
  },
  {
    label: "LinkedIn",
    href: links.linkedin,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7 0h3.8v2.2h.1c.5-1 1.8-2.2 3.7-2.2 4 0 4.7 2.6 4.7 6v7h-4v-6.2c0-1.5 0-3.5-2.1-3.5s-2.4 1.7-2.4 3.4V24h-4V8z"/></svg>
    ),
  },
  {
    label: "LeetCode",
    href: links.leetcode,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M16.1 4.4a1.6 1.6 0 0 1 2.2 0l3.3 3.3a1.6 1.6 0 0 1 0 2.2l-3.3 3.3a1.6 1.6 0 1 1-2.2-2.2L17.4 9l-1.3-1.3a1.6 1.6 0 0 1 0-2.3zM10 3.1a1.6 1.6 0 0 1 0 2.3L5 10.5l5 5a1.6 1.6 0 1 1-2.3 2.3L1.6 12 7.7 5.9A1.6 1.6 0 0 1 10 3.1z"/></svg>
    ),
  },
  {
    label: "Instagram",
    href: links.instagram,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm0 2h10c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3zm10 1.5a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10z"/></svg>
    ),
  },
];

export const tech: TechGroup[] = [
  { title: "Frontend", desc: "Modern, accessible, and animated UIs.", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Radix UI"] },
  { title: "Backend & Email", desc: "APIs, email delivery, and security.", items: ["Route Handlers", "Nodemailer", "React Email", "Server Actions"] },
  { title: "Tooling", desc: "Performance, linting, and DX.", items: ["ESLint", "Turbopack", "TypeScript", "PostCSS"] },
  { title: "Security & SEO", desc: "Strong headers and search-optimized.", items: ["CSP", "Robots.txt", "Sitemap", "Open Graph"] },
];

export const featured: Featured[] = [
  { title: "Web-Based SQL Query Builder", href: "#", desc: "Build SQL visually (React + Tailwind)." },
  { title: "Resume Builder v5", href: "https://resume-builder-5-fawn.vercel.app/", desc: "User stats and authentication." },
  { title: "Resume Builder v2", href: "https://resume-builder-2-three.vercel.app/", desc: "Friendly design with stats." },
  { title: "Portfolio Website", href: "https://chatbot-info-by-monkey.vercel.app/", desc: "Sleek skills showcase." },
  { title: "Wiki Clone", href: "https://monkey-wikipedia-clone-advanced.vercel.app/", desc: "Simple Wikipedia UI." },
];
