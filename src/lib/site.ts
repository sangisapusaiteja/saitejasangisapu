import { personalInfo } from "@/lib/data";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://saitejasangisapu.tejaverse.org"
).replace(/\/+$/, "");

export const siteName = personalInfo.name;

export const siteTitle = `${personalInfo.name} — ${personalInfo.roles[0]}`;

export const siteDescription =
  "Saiteja Sangisapu is a software engineer in Bengaluru building full-stack products with React, Next.js, Nest.js and PostgreSQL. Deep case studies on real-time systems, multi-tenant architecture and performance work.";

export const siteKeywords = [
  "Saiteja Sangisapu",
  "Software Engineer",
  "Full-Stack Developer",
  "React Developer",
  "Next.js Developer",
  "TypeScript",
  "Nest.js",
  "PostgreSQL",
  "Supabase",
  "Bengaluru",
  "Portfolio",
  "Engineering case studies",
];

export const ogImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: `${personalInfo.name} — ${personalInfo.roles[0]}`,
};
