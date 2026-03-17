export type SocialLink = {
  label: string;
  href: string;
};

export type Stat = {
  value: string;
  label: string;
  note: string;
};

export type SkillCluster = {
  title: string;
  items: string[];
};

export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  impact: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  stack: string[];
  heroImage: string;
  gallery: string[];
  featured: boolean;
};

export const profile = {
  name: "Abdur Rahman",
  role: "Software Engineer - GenAI",
  location: "Bangalore, India",
  email: "abdur.rahman.dev.ai@gmail.com",
  intro:
    "I build production AI products where model quality, system reliability, and user experience are engineered as one system.",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "X", href: "https://x.com/" },
  ] satisfies SocialLink[],
};

export const stats: Stat[] = [
  {
    value: "100M+",
    label: "Job Records Resolved",
    note: "Semantic matching pipeline with high-throughput processing.",
  },
  {
    value: "10k+",
    label: "Active AI Users",
    note: "Conversational AI deployed across multiple geographies.",
  },
  {
    value: "40%",
    label: "API Cost Reduction",
    note: "Private LLM infrastructure deployed on GCP with Ollama.",
  },
];

export const experiences: ExperienceEntry[] = [
  {
    role: "AI and Web Developer",
    company: "What Digital Technologies (WhatJobs)",
    period: "Dec 2023 - Present",
    location: "Bangalore, India",
    summary:
      "Lead delivery of AI-powered product systems spanning semantic search, autonomous agent workflows, and production frontend/backend architecture.",
    highlights: [
      "Engineered semantic resolver pipelines for 100M+ noisy job-title records.",
      "Shipped private LLM inference stack that reduced external API dependency by 40%.",
      "Authored 300+ pytest suites to protect reliability across high-volume traffic.",
    ],
  },
];

export const skillClusters: SkillCluster[] = [
  {
    title: "GenAI and NLP",
    items: [
      "OpenAI, Gemini, Anthropic orchestration",
      "RAG architecture and evaluation loops",
      "Prompt systems and tool/function calling",
      "NER pipelines (BIO tagging), SpaCy",
    ],
  },
  {
    title: "Backend and Infra",
    items: [
      "Python (FastAPI, Flask, Django)",
      "Node.js services and event-driven APIs",
      "Docker, Linux, GCP deployment workflows",
      "Async orchestration and task reliability",
    ],
  },
  {
    title: "Search and Data",
    items: [
      "PostgreSQL, Redis, Supabase",
      "Apache SOLR and semantic retrieval",
      "pgvector, ChromaDB, hybrid search",
      "Schema.org and search visibility systems",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "semantic-job-resolver",
    title: "Semantic Job Resolver",
    category: "Search / NLP",
    year: "2024",
    impact: "100M+ listings classified with intent-level relevance improvements.",
    summary:
      "A production semantic classification and retrieval system that turns noisy, real-world job titles into structured and searchable entities.",
    challenge:
      "Keyword matching could not capture intent from inconsistent titles across countries, industries, and spelling variations.",
    approach:
      "Built an NLP pipeline with BIO tagging, contextual keyword expansion, and embedding-backed ranking integrated into Apache SOLR.",
    outcome:
      "Search quality and speed improved significantly, unlocking stronger user engagement and monetization potential.",
    stack: ["Python", "Apache SOLR", "SpaCy", "PostgreSQL", "GCP"],
    heroImage: "/semantic-job-resolver/photo-1.png",
    gallery: [
      "/semantic-job-resolver/photo-1.png",
      "/semantic-job-resolver/photo-2.png",
      "/semantic-job-resolver/photo-3.png",
    ],
    featured: true,
  },
  {
    slug: "ai-seo-architect",
    title: "AI SEO Architect",
    category: "Generative AI / SEO",
    year: "2024",
    impact: "5M+ internal links generated and indexed content velocity increased.",
    summary:
      "Autonomous content-generation system for SEO landing pages with structured answers, internal linking, and trend-aware copy generation.",
    challenge:
      "Manual copy pipelines could not keep up with millions of location-role combinations and schema requirements.",
    approach:
      "Designed a generation workflow that creates high-quality descriptions and FAQ schema with automatic cross-linking to high-value internal routes.",
    outcome:
      "Improved crawlability, stronger long-tail visibility, and better user retention from richer content journeys.",
    stack: ["Python", "LLMs", "Schema.org", "Internal Linking Engine", "Analytics"],
    heroImage: "/ai-seo-architect/photo1.png",
    gallery: [
      "/ai-seo-architect/photo1.png",
      "/ai-seo-architect/photo2.png",
      "/ai-seo-architect/photo3.png",
    ],
    featured: true,
  },
  {
    slug: "lucy-ai-assistant",
    title: "Lucy AI Assistant",
    category: "Conversational AI",
    year: "2023",
    impact: "10k+ active users across multiple markets.",
    summary:
      "A conversational recruiting assistant guiding job seekers through discovery and matching using natural dialogue.",
    challenge:
      "Traditional filter-first UX introduced friction and low confidence for job seekers with unclear intent.",
    approach:
      "Built a conversational orchestration layer that extracts user constraints and maps them to relevant opportunities in real time.",
    outcome:
      "Higher engagement quality with guided decision support and scalable conversational interfaces.",
    stack: ["Flask", "GPT", "SpaCy", "iframe integration", "CORS"],
    heroImage: "/profile-photo-1.png",
    gallery: ["/profile-photo-1.png", "/profile-photo.png"],
    featured: true,
  },
  {
    slug: "global-resume-parser",
    title: "Global Resume Parser",
    category: "RAG / Data Extraction",
    year: "2023",
    impact: "2M+ resumes processed across 40+ countries and 15 languages.",
    summary:
      "A multilingual extraction system that transforms unstructured resumes into reliable structured candidate profiles.",
    challenge:
      "Manual parsing pipelines were fragile across language and format diversity.",
    approach:
      "Combined LLM-guided extraction with retrieval patterns and strict output normalization for downstream matching quality.",
    outcome:
      "Higher-quality candidate data with global coverage and improved matching confidence.",
    stack: ["Google GenAI SDK", "RAG", "JSON schema", "PostgreSQL", "Pipelines"],
    heroImage: "/profile-photo.png",
    gallery: ["/profile-photo.png", "/profile-photo-1.png"],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}

export function getAdjacentProjects(slug: string): { previous: Project; next: Project } | undefined {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return undefined;
  }

  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return { previous, next };
}

