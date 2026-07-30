// Single source of truth for all portfolio content.
// Edit the values below to update the site — no component changes needed.

export const profile = {
  name: "Najaf Abbas",
  headline: "Software Engineer",
  tagline:
    "I build fast, accessible web applications and enjoy turning ideas into products people actually use.",
  location: "Pakistan",
  email: "najafabbas2005@gmail.com",
  // Digits only, including country code (no +, spaces or dashes).
  whatsapp: "923232248742",
  resumeUrl: "", // e.g. "/resume.pdf" — placed in the public/ folder
  avatarUrl: "", // e.g. "/avatar.jpg" — placed in the public/ folder
  about: [
    "I am a software engineer focused on building end-to-end web products, from database schema to polished user interface.",
    "I care about clean architecture, readable code and shipping features that solve real problems. Outside of work I contribute to open source and keep learning new parts of the stack.",
  ],
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "whatsapp" | "mail" | "x" | "instagram" | "facebook";
};

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/NajafAbbas1", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/najaf-abbas/", icon: "linkedin" },
  {
    label: "WhatsApp",
    href: `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
      "Hi Najaf, I found your portfolio and would like to connect.",
    )}`,
    icon: "whatsapp",
  },
  { label: "Email", href: `mailto:${profile.email}`, icon: "mail" },
  { label: "X", href: "https://x.com/najaf91742", icon: "x" },
  { label: "Instagram", href: "https://www.instagram.com/najaffabbas", icon: "instagram" },
];

export type Experience = {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location?: string;
  highlights: string[];
  stack?: string[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineer",
    company: "Company Name",
    period: "2024 — Present",
    location: "Remote",
    highlights: [
      "Built and shipped features across the stack for a product used by thousands of users.",
      "Improved page load performance by optimising bundle size and database queries.",
      "Collaborated with design and product to scope, estimate and deliver releases.",
    ],
    stack: ["TypeScript", "React", "Node.js", "PostgreSQL"],
  },
  {
    role: "Software Engineering Intern",
    company: "Company Name",
    period: "2023 — 2024",
    location: "Onsite",
    highlights: [
      "Implemented REST endpoints and automated tests for the internal dashboard.",
      "Fixed reported bugs and wrote documentation for onboarding new contributors.",
    ],
    stack: ["Python", "Django", "Docker"],
  },
];

export type Education = {
  degree: string;
  institution: string;
  period: string;
  details?: string[];
};

export const education: Education[] = [
  {
    degree: "BS Computer Science",
    institution: "University Name",
    period: "2022 — 2026",
    details: ["Relevant coursework: Data Structures, Algorithms, Databases, Operating Systems."],
  },
  {
    degree: "Intermediate (Pre-Engineering)",
    institution: "College Name",
    period: "2020 — 2022",
  },
];

export type Project = {
  name: string;
  description: string;
  tech: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Project One",
    description:
      "A full-stack application with authentication, a dashboard and role-based access control.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    repoUrl: "https://github.com/NajafAbbas1",
    liveUrl: "",
    featured: true,
  },
  {
    name: "Project Two",
    description:
      "A REST API with background jobs, caching and full test coverage, deployed with Docker.",
    tech: ["Python", "FastAPI", "Redis", "Docker"],
    repoUrl: "https://github.com/NajafAbbas1",
  },
  {
    name: "Project Three",
    description: "A responsive marketing site with a CMS-driven blog and perfect Lighthouse scores.",
    tech: ["Next.js", "Tailwind CSS"],
    repoUrl: "https://github.com/NajafAbbas1",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "C++"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "FastAPI", "PostgreSQL", "MongoDB"] },
  { group: "Tools", items: ["Git", "Docker", "Linux", "CI/CD", "Figma"] },
];
