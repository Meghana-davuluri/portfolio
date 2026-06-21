/**
 * Content for the personal portfolio of Sai Meghana Davuluri.
 * Audience: recruiters, hiring managers, founders scouting talent.
 * Voice: first person, outcome-led, metrics from the résumé.
 */

export const META = {
  name: "Meghana Davuluri",
  shortName: "Meghana Davuluri",
  title: "Full Stack & AI Engineer",
  location: "FL",
  email: "meghan.davuluri@gmail.com",
  linkedin: "https://www.linkedin.com/in/meghana-davuluri-397b37130/",
  github: "https://github.com/Meghana-davuluri",
  kaggle: "https://www.kaggle.com/meghanadavuluri",
  scholar: "https://scholar.google.com/citations?user=wYMZgiAAAAAJ&hl=en",
  resumeUrl: "/resume.pdf",
  tagline: "I design, build, and ship AI products end-to-end.",
};

export const HERO = {
  lead: "I build AI products",
  rotating: ["people actually use.", "that ship.", "from idea to production."],
  blurb:
    "Full Stack & AI Engineer with 6 years building scalable, production-grade software — at AWS, Deloitte, and Microsoft, and now shipping AI products of my own. I build products end-to-end: frontend, backend, LLM/vision pipelines, and the cloud infrastructure that runs them.",
};

export type Skill = { group: string; items: string[] };

export const SKILLS: Skill[] = [
  {
    group: "AI / LLM",
    items: [
      "GPT-4o · Claude · Gemini",
      "RAG pipelines & reranking",
      "Vector search / embeddings",
      "Vision models (face & plate OCR)",
      "Voice agents (ElevenLabs)",
      "Multi-agent · MCP · LangChain",
    ],
  },
  {
    group: "Frontend",
    items: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS", "ReactFlow · GraphQL"],
  },
  {
    group: "Backend",
    items: ["Java · Spring Boot", "Python · FastAPI", "REST APIs · Microservices", "PostgreSQL · MongoDB", "DynamoDB · SQLite · Redis"],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS (EKS, Lambda, RDS, S3)", "GCP (Cloud Run, Cloud SQL)", "Vercel", "Docker · Kubernetes", "CI/CD"],
  },
];

export type Project = {
  name: string;
  blurb: string;
  role: string;
  stack: string[];
  status: "Live" | "Beta" | "In development";
  href?: string;
  sim?: "facefind" | "apexlot";
  // a logo/image visual (path in /public) shown contained on a light tile
  image?: string;
  // a real app screenshot (path in /public) shown full-bleed in a framed card
  screenshot?: string;
  // a built-in high-level "how it works" pipeline diagram, by key
  diagram?: "hootenyoung" | "askabhi" | "sheero";
  metrics?: { value: string; label: string }[];
  confidential?: boolean;
};

export const PROJECTS: Project[] = [
  {
    name: "FaceFind",
    blurb:
      "Event photographers upload a shoot; guests find every photo they're in by uploading a selfie — powered by face-recognition embeddings and approximate-nearest-neighbor vector search across albums of 500–5,000+ photos. I built the full stack and migrated it to a serverless architecture that scales to zero between events.",
    role: "Solo — design, engineering, ML, infra",
    stack: ["Next.js", "Python", "Cloud Run", "Upstash", "Vercel"],
    status: "Live",
    sim: "facefind",
    metrics: [
      { value: "<3s", label: "selfie → matches" },
      { value: "~85%", label: "infra cost cut (serverless)" },
      { value: "5,000+", label: "photos per album" },
    ],
  },
  {
    name: "Ask ABHI",
    blurb:
      "AI-powered SAP error-resolution platform (flagship product). I architected and shipped it on Spring Boot (Java 21) + React, built a multi-model AI pipeline (GPT-4o, Gemini, Vertex AI Discovery) with screenshot-based error capture and LLM trace masking, and a voice sales agent that books demos. In production for enterprise customers on AWS + GCP.",
    role: "Senior Software Engineer · lead on the AI platform",
    stack: ["Java 21", "Spring Boot", "React", "Multi-model AI", "RAG", "AWS", "GCP"],
    status: "Live",
    href: "https://askabhi.ai",
    diagram: "askabhi",
    metrics: [
      { value: "<5 min", label: "SAP resolution (was 2–4 hrs)" },
      { value: "~95%", label: "faster first response" },
      { value: "100%", label: "inbound demos auto-booked" },
    ],
  },
  {
    name: "Hooten Young — AI Marketing Intelligence",
    blurb:
      "For Hooten Young, a premium spirits & cigars brand: a platform that runs a multi-model LLM pipeline (GPT-4o + Gemini) for content classification, theme extraction, and engagement scoring, then delivers weekly competitor-driven content recommendations the marketing team acts on.",
    role: "Lead engineer — client engagement",
    stack: ["React", "Python", "FastAPI", "GPT-4o", "Gemini", "Cloud Run"],
    status: "Live",
    diagram: "hootenyoung",
    metrics: [
      { value: "5,500+", label: "posts analyzed" },
      { value: "40", label: "competitor brands tracked" },
      { value: "~70%", label: "research time saved" },
    ],
  },
  {
    name: "Sheero — Personal AI Assistant",
    blurb:
      "My own AI executive assistant. A persistent, file-based 'brain' (markdown in a git repo) you talk to from anywhere via a Telegram bot that routes to Claude Code with full context — running entirely local on my Mac, with auto-capture, daily rituals, and scheduled nudges. The memory layer most AI agents are missing.",
    role: "Solo — design & engineering",
    stack: ["Python", "Claude Code", "Telegram Bot API", "launchd", "Markdown/git"],
    status: "Live",
    diagram: "sheero",
    metrics: [
      { value: "Local-only", label: "no cloud · your data stays home" },
      { value: "9", label: "life pillars tracked" },
      { value: "Anywhere", label: "drive it from your phone" },
    ],
  },
  {
    name: "ApexLot",
    blurb:
      "Visual photo search for car events with cross-event license-plate alerts. I integrated GPT-4o + Replicate vision models for plate OCR and image embeddings, with vector similarity search and an alerting layer that notifies users whenever their car shows up at any covered event.",
    role: "Solo — engineering & ML pipeline",
    stack: ["Next.js", "Python", "GPT-4o Vision", "Replicate", "Postgres"],
    status: "Beta",
    screenshot: "/apexlot/apexlot-app.png",
    metrics: [
      { value: "~95%", label: "plate match accuracy" },
      { value: "<10s", label: "find a car (was 30+ min)" },
      { value: "10,000+", label: "photos searched per event" },
    ],
  },
  {
    name: "BookNest",
    blurb:
      "A QR-checkout library system for a charter school. I added LLM-driven personalized book recommendations (GPT-4o scored against each student's history and grade) and GPT-4o ISBN-to-metadata auto-fill that cut catalog entry from ~3 minutes to under 10 seconds per book.",
    role: "Solo — full-stack",
    stack: ["Next.js 16", "SQLite", "GPT-4o", "QR"],
    status: "Live",
    metrics: [
      { value: "95%+", label: "less catalog-entry time" },
      { value: "1-click", label: "curated student picks" },
    ],
  },
];

export const STATS = [
  { value: "6", label: "Years building production software" },
  { value: "5", label: "AI products shipped in 2026" },
  { value: "End-to-end", label: "Frontend → ML → cloud infra" },
];

export type Role = {
  company: string;
  title: string;
  period: string;
  detail: string;
  stack: string;
};

export const EXPERIENCE: Role[] = [
  {
    company: "Ask ABHI",
    title: "Senior Software Engineer",
    period: "Aug 2024 – Present",
    detail:
      "Architected and shipped an AI-powered SAP error-resolution platform in production — RAG retrieval on GPT-4o, role-based access with Keycloak SSO, and a voice sales agent. Cut error resolution from 2–4 hours to under 5 minutes for enterprise support engineers.",
    stack: "Java 21 · Spring Boot · React · GPT-4o · RAG · AWS (EKS/RDS)",
  },
  {
    company: "Deloitte (client: Elevance Health)",
    title: "Full Stack Developer",
    period: "Sep 2023 – Feb 2024",
    detail:
      "Built enterprise healthcare applications; migrated legacy monoliths to AWS microservices (60% faster deploys) and implemented a GraphQL/Apollo layer that improved performance ~35%.",
    stack: "Java · Spring Boot · React · GraphQL · AWS · PostgreSQL",
  },
  {
    company: "Amazon Web Services (AWS)",
    title: "Software Development Engineer",
    period: "Jun 2022 – Jun 2023",
    detail:
      "Cryptography-focused backend for internal and external AWS customers — SM3 hash support via JNI, automated mTLS certificate rotation on Lambda, and CloudWatch/S3 observability pipelines.",
    stack: "Java · Python · AWS Lambda · Spring Security · JWT · mTLS",
  },
  {
    company: "Tata Consultancy Services (client: Microsoft)",
    title: "Full Stack Developer",
    period: "Feb 2019 – Feb 2021",
    detail:
      "Built responsive enterprise web apps; migrated JavaScript codebases to TypeScript to cut runtime errors, with comprehensive JUnit/Jest test coverage.",
    stack: "React · TypeScript · Java Spring MVC · ASP.NET MVC · SQL Server",
  },
];

export const EDUCATION = [
  {
    degree: "M.S. Computer Science",
    school: "Texas A&M University–Kingsville",
    period: "2021 – 2022",
  },
  {
    degree: "B.Tech, Computer Science & Engineering",
    school: "India",
    period: "2014 – 2018",
  },
];

export type Publication = {
  title: string;
  venue: string;
  year: string;
  note?: string;
};

export const PUBLICATIONS: Publication[] = [
  {
    title: "Real Time Moving and Static Vehicle Detection with UAV Visual Media",
    venue: "Texas A&M University–Kingsville",
    year: "2022",
    note: "The research foundation behind ApexLot's vehicle detection.",
  },
  {
    title: "Finding Related Forum Posts through Intention-Based Segmentation",
    venue: "Co-authored",
    year: "2018",
  },
];

// Speaking, certifications, and recent learning.
export const LEARNING = [
  { label: "Presented a Claude / AI workshop", year: "2026" },
  { label: "Kaggle — competitions & datasets", year: "ongoing" },
];

// Visual tech-stack wall (a flat list, grouped logically for badges).
export const TECH_STACK = [
  "Python", "Java", "TypeScript", "JavaScript", "SQL",
  "Next.js", "React", "Spring Boot", "FastAPI", "Tailwind",
  "GPT-4o", "Claude", "Gemini", "RAG", "Vector search", "LangChain",
  "AWS", "GCP", "Vercel", "Docker", "Kubernetes",
  "PostgreSQL", "MongoDB", "Redis", "Replicate", "ElevenLabs",
];

export const CURRENTLY_LEARNING =
  "Agentic systems & MCP, custom img2img model training, and pushing AI reliability in production.";

export const ABOUT = [
  "I'm a Full Stack & AI Engineer based in FL with 6 years building production-grade software — at AWS, Deloitte, and Microsoft, and now shipping AI products end-to-end.",
  "My recent work is mostly visual and LLM-driven AI: FaceFind does face search for event photographers, I lead engineering on Ask ABHI (an AI assistant for SAP operators), and I built the AI marketing-intelligence platform for Hooten Young that turns competitor data into weekly content recommendations.",
  "I'm drawn to the problems where the real challenge is making AI dependable at scale — accurate, fast, and ready for the people who use it every day. I work across the whole stack: Java/Spring Boot and Python on the backend, React/Next.js on the front, RAG and vision pipelines for the AI, on AWS and GCP.",
];
