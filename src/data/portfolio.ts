// Single source of truth for all portfolio content.
// Edit the values below to update the site — no component changes needed.

export const profile = {
  name: "Najaf Abbas",
  headline: "Computational Finance Student at NED University",
  tagline:
    "I work at the intersection of finance and code — risk, data and Python — and I build things for the web along the way.",
  location: "Karachi, Pakistan",
  email: "najafabbas2005@gmail.com",
  // Digits only, including country code (no +, spaces or dashes).
  whatsapp: "923232248742",
  resumeUrl: "", // e.g. "/resume.pdf" — placed in the public/ folder
  avatarUrl: "", // e.g. "/avatar.jpg" — placed in the public/ folder
  about: [
    "I am a Computational Finance undergraduate at NED University of Engineering and Technology, currently interning with the risk function at the State Bank of Pakistan.",
    "I enjoy combining quantitative finance with programming — Python, data analysis and web development — and I stay active on campus through the Google Developer Group and Quants Society.",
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
    role: "Intern",
    company: "State Bank of Pakistan (SBP)",
    period: "Jun 2026 — Present",
    location: "Karachi Division, Sindh, Pakistan · On-site",
    highlights: [
      "Internship with the risk function, working on risk management and enterprise risk management workstreams.",
    ],
    stack: ["Risk Management", "Enterprise Risk Management"],
  },
  {
    role: "Events Team Member",
    company: "Google Developer Group on Campus — NEDUET",
    period: "Nov 2025 — May 2026",
    location: "Karachi, Pakistan · Part-time",
    highlights: [
      "Planned and ran on-campus developer events and workshops as part of the events team.",
    ],
    stack: ["Event Management", "Event Planning"],
  },
  {
    role: "Director of Photography",
    company: "Quants Society",
    period: "Oct 2025 — May 2026",
    location: "Karachi, Pakistan · Part-time",
    highlights: [
      "Led the photography and videography domain, covering society events end to end.",
      "Conducted walk-in interviews to recruit and onboard the photography team.",
    ],
    stack: ["Photography", "Event Photography", "Videography"],
  },
  {
    role: "Student Brand Ambassador",
    company: "DataCrumbs",
    period: "Dec 2025 — Feb 2026",
    location: "Remote · Internship",
    highlights: [
      "Represented DataCrumbs on campus, promoting its data and AI programs to students.",
    ],
    stack: ["Marketing", "Communication"],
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
    degree: "Bachelor's degree, Computational Finance",
    institution: "NED University of Engineering and Technology",
    period: "Oct 2023 — 2027",
    details: ["Skills: Python, cost accounting, quantitative finance and data analysis."],
  },
  {
    degree: "Pre-Engineering (Intermediate)",
    institution: "Jinnah Govt College Nazimabad",
    period: "Oct 2021 — Sep 2023",
    details: ["Grade: A"],
  },
  {
    degree: "Matriculation",
    institution: "Al Murtaza School",
    period: "2009 — Jun 2021",
    details: ["Grade: A", "Activities: team leader and class representative."],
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
  { group: "Programming", items: ["Python", "JavaScript", "SQL", "HTML & CSS"] },
  {
    group: "Finance & Risk",
    items: ["Risk Management", "Enterprise Risk Management", "Cost Accounting", "Data Analysis"],
  },
  { group: "Tools", items: ["Excel", "Git & GitHub", "PowerPoint", "Adobe Lightroom"] },
  {
    group: "Other",
    items: ["Event Management", "Event Planning", "Photography", "Videography", "Communication"],
  },
];
