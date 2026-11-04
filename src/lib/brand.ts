export const brand = {
  name: "OMNQOR Technologies",
  shortName: "OMNQOR",
  tagline: "The Core of What's Next.",
  taglineUpper: "THE CORE OF WHAT'S NEXT.",
  secondary: "Engineering intelligent software for a world that never stands still.",
  description:
    "OMNQOR is a next-generation software and AI technology company focused on building purposeful systems—intelligent applications, automation, and digital infrastructure engineered for lasting value.",
  supportEmail: "hello@omnqor.com",
  /** Placeholder — replace with production contact details. */
  supportPhone: "+1 (000) 000-0000",
  mission:
    "Build purposeful technology that solves complex problems and creates meaningful long-term value.",
  vision:
    "A forward-thinking software and AI company where intelligent systems, precise engineering, and ambitious ideas work together to build beyond today.",
} as const;

export const navLinks = [
  { href: "/#technology", label: "Technology" },
  { href: "/#solutions", label: "Solutions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const technologyPillars = [
  {
    id: "software",
    title: "Software engineering",
    summary:
      "Typed systems, durable architecture, and production-minded delivery for products that have to hold up.",
  },
  {
    id: "ai",
    title: "AI systems",
    summary:
      "Practical intelligence layered into products—models, pipelines, and interfaces designed for real workflows.",
  },
  {
    id: "automation",
    title: "Automation",
    summary:
      "Operational systems that remove friction, connect tools, and keep complex processes reliable.",
  },
  {
    id: "infrastructure",
    title: "Digital infrastructure",
    summary:
      "Platforms and foundations that scale cleanly—secure defaults, clear interfaces, long-term maintainability.",
  },
] as const;

export const solutions = [
  {
    id: "ai-apps",
    title: "AI-powered applications",
    summary:
      "Product experiences that use intelligence where it creates clarity—not noise—across customer and internal workflows.",
  },
  {
    id: "automation",
    title: "Intelligent automation",
    summary:
      "End-to-end automation that connects people, data, and systems with measurable operational leverage.",
  },
  {
    id: "custom-software",
    title: "Custom software development",
    summary:
      "Bespoke platforms and tools engineered around your constraints, standards, and growth path.",
  },
  {
    id: "platforms",
    title: "Digital platforms & infrastructure",
    summary:
      "Composable platforms and infrastructure that support products, teams, and evolving technical requirements.",
  },
] as const;

export const inquiryCategories = [
  "Project inquiry",
  "Business partnership",
  "Product or engineering inquiry",
  "Press / media",
  "Careers question",
  "General",
] as const;

export const roles = [
  "Software Engineer",
  "Full-Stack Developer",
  "Backend Developer",
  "Frontend Developer",
  "AI Engineer",
  "Machine Learning Engineer",
  "DevOps Engineer",
  "UI/UX Designer",
  "Product Manager",
  "Startup Founder",
  "Technical Entrepreneur",
  "Other",
] as const;

export const experienceLevels = [
  "Student / Early career",
  "1–3 years",
  "3–5 years",
  "5–10 years",
  "10+ years",
] as const;

export const applicationStatuses = [
  "new",
  "reviewing",
  "interview",
  "accepted",
  "declined",
] as const;

export type ApplicationStatus = (typeof applicationStatuses)[number];

/** Legacy ecosystem content retained for /ecosystem redirects and internal reference. */
export const ecosystemPillars = [
  {
    id: "network",
    name: "OMNQOR Network",
    status: "In development",
    summary:
      "Where developers and technical professionals connect, share knowledge, find collaborators, and form teams.",
    detail:
      "Network is the people layer of OMNQOR—profiles, skills, collaboration spaces, and pathways to form teams around real work.",
  },
  {
    id: "labs",
    name: "OMNQOR Labs",
    status: "In development",
    summary:
      "Where ideas are pressure-tested through research, experimentation, and engineering.",
    detail:
      "Labs is the environment for prototypes, applied research, and technical exploration.",
  },
  {
    id: "ventures",
    name: "OMNQOR Ventures",
    status: "Planned",
    summary: "Where strong technical ideas become real businesses.",
    detail:
      "Ventures is our planned path from concept to company inside the OMNQOR ecosystem.",
  },
  {
    id: "systems",
    name: "OMNQOR Systems",
    status: "In development",
    summary:
      "Software products, platforms, and infrastructure built and operated by OMNQOR.",
    detail:
      "Systems is the product arm of the company—tools, platforms, and SaaS that OMNQOR engineers and ships.",
  },
] as const;
