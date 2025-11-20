export type NavLink = {
  href: string;
  label: string;
};

export type SocialLink = {
  href: string;
  label: string;
  icon: "github" | "linkedin" | "mail";
};

export type ProjectEntry = {
  title: string;
  summary: string;
  description: string;
  tech: string[];
  year: string;
  primaryLink: {
    href: string;
    label: string;
  };
  secondaryLink?: {
    href: string;
    label: string;
  };
  featured?: boolean;
};

export type ExperienceEntry = {
  company: string;
  title: string;
  period: string;
  achievements: string[];
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

export const navLinks: NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export const socialLinks: SocialLink[] = [
  {
    href: "https://github.com/avery-holt",
    label: "GitHub",
    icon: "github",
  },
  {
    href: "https://www.linkedin.com/in/avery-holt",
    label: "LinkedIn",
    icon: "linkedin",
  },
  {
    href: "mailto:hello@averyholt.dev",
    label: "Email",
    icon: "mail",
  },
];

export const projects: ProjectEntry[] = [
  {
    title: "Lumen Studio",
    summary:
      "Premium marketing site for a digital studio with composable sections, custom CMS integration, and cinematic motion cues.",
    description:
      "Led the design and build of a headless CMS-powered marketing experience. Authored a reusable design system and implemented fluid motion with Framer Motion and Lenis smooth scrolling.",
    tech: ["Next.js", "Typescript", "Framer Motion", "Sanity"],
    year: "2024",
    primaryLink: {
      href: "https://lumenstudio.io",
      label: "Visit site",
    },
    secondaryLink: {
      href: "https://github.com/avery-holt/lumen-studio",
      label: "Source",
    },
    featured: true,
  },
  {
    title: "Pulse Analytics",
    summary:
      "Self-serve analytics dashboard with real-time data visualizations and guided onboarding.",
    description:
      "Architected a modular dashboard experience using server components, streaming charts, and ML-backed insights surfaced in plain language.",
    tech: ["Next.js", "d3.js", "Postgres", "Edge Functions"],
    year: "2023",
    primaryLink: {
      href: "https://pulseanalytics.app",
      label: "Live demo",
    },
    secondaryLink: {
      href: "https://github.com/avery-holt/pulse-analytics",
      label: "Source",
    },
  },
  {
    title: "Atlas Design System",
    summary:
      "Composable component library powering cross-platform experiences for a fintech org.",
    description:
      "Built a themable React component library with tokens-first architecture, accessibility baked in, and full Storybook documentation.",
    tech: ["Storybook", "Styled Components", "Radix UI", "Jest"],
    year: "2022",
    primaryLink: {
      href: "https://atlas.design",
      label: "Case study",
    },
  },
];

export const experience: ExperienceEntry[] = [
  {
    company: "Northwind Collective",
    title: "Senior Frontend Engineer",
    period: "2022 — Present",
    achievements: [
      "Shipped conversion-focused landing experiences that lifted lead gen by 38%.",
      "Introduced design system foundations that reduced build time by 45%.",
      "Mentored engineers through performance-first architecture reviews and pairing.",
    ],
  },
  {
    company: "Sightline Labs",
    title: "Lead Product Engineer",
    period: "2019 — 2022",
    achievements: [
      "Launched the company\'s flagship data product across web and mobile.",
      "Defined accessibility and testing standards adopted org-wide.",
      "Partnered with design to deliver research-based experiments every sprint.",
    ],
  },
  {
    company: "Freelance",
    title: "UI Engineer & Designer",
    period: "2015 — 2019",
    achievements: [
      "Delivered brand-to-build engagements for 40+ startups and agencies.",
      "Built immersive storytelling microsites featured on Awwwards and CSS Design Awards.",
    ],
  },
];

export const skills = [
  "Next.js",
  "Typescript",
  "React",
  "GraphQL",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Storybook",
  "Framer Motion",
  "Three.js",
  "Accessibility",
  "Design Systems",
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Avery is the rare engineer who speaks design fluently. Our marketing velocity doubled once they took ownership of the front of the stack.",
    author: "Lina Watkins",
    role: "Director of Product Design, Northwind Collective",
  },
  {
    quote:
      "From audit to delivery, Avery rebuilt our experience layer with calm confidence. We now iterate in hours instead of weeks.",
    author: "Marcos Ortega",
    role: "CTO, Pulse Analytics",
  },
];
