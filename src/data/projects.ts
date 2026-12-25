import type { Project } from "./types.ts";

/** In order of importance, which is also the order on the page. */
export const projects: Project[] = [
  {
    slug: "cinetaste",
    main: true,
    name: "CineTaste",
    what: "Film app that explains its picks",
    builtWith: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "React",
      "TypeScript",
      "Vite",
      "Playwright",
      "Docker",
      "GitHub Actions",
    ],
    links: [
      { label: "Try CineTaste", href: "https://cinetaste-rho.vercel.app/" },
      { label: "Source on GitHub", href: "https://github.com/FlorentLatifi/cinetaste" },
    ],
  },
  {
    slug: "gjurme",
    name: "Gjurmë",
    what: "News from 21 Albanian outlets",
    builtWith: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Claude API",
      "React",
      "TypeScript",
      "Docker",
      "GitHub Actions",
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/FlorentLatifi/Gjurm-" }],
  },
  {
    slug: "thesis",
    name: "JavaSmell",
    what: "My thesis, on fixing Java code",
    builtWith: [
      "Python",
      "scikit-learn",
      "tree-sitter",
      "FastAPI",
      "React",
      "TypeScript",
      "Docker",
      "GitHub Actions",
    ],
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/FlorentLatifi/Code-Smell-Detection-and-Refactoring-Recommendations",
      },
    ],
  },
  {
    slug: "pragu",
    name: "Pragu",
    what: "Accessibility scanner for Android",
    builtWith: [
      "TypeScript",
      "Node.js",
      "Kotlin",
      "Android",
      "React Native",
      "Jetpack Compose",
      "Vitest",
      "Playwright",
      "GitHub Actions",
    ],
    links: [
      { label: "Read the docs", href: "https://florentlatifi.github.io/Pragu/" },
      { label: "Source on GitHub", href: "https://github.com/FlorentLatifi/Pragu" },
    ],
  },
];
