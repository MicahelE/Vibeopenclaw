import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { categories, skills } from "./schema";
import { sql } from "drizzle-orm";
import path from "path";
import fs from "fs";

const dbDir = process.env.DATABASE_DIR || path.join(process.cwd(), "data");
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const sqlite = new Database(path.join(dbDir, "vibeopenclaw.db"));
sqlite.pragma("journal_mode = WAL");
const db = drizzle(sqlite);

// Create tables
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    icon TEXT
  );

  CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    short_description TEXT,
    author TEXT NOT NULL,
    category_slug TEXT NOT NULL REFERENCES categories(slug),
    github_url TEXT,
    clawhub_url TEXT,
    security_rating TEXT NOT NULL DEFAULT 'caution',
    permissions_required TEXT,

    featured INTEGER DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    service_type TEXT,
    created_at TEXT NOT NULL
  );
`);

const now = new Date().toISOString();

// Upsert categories (insert or update on conflict)
const categoryData = [
  {
    name: "Productivity",
    slug: "productivity",
    description: "Skills that boost your daily workflow and task management",
    icon: "zap",
  },
  {
    name: "Development",
    slug: "development",
    description: "Coding, DevOps, and software engineering tools",
    icon: "code",
  },
  {
    name: "Communication",
    slug: "communication",
    description: "Messaging, email, and social media integrations",
    icon: "message-circle",
  },
  {
    name: "Automation",
    slug: "automation",
    description: "Workflow automation and task scheduling",
    icon: "repeat",
  },
  {
    name: "Security",
    slug: "security",
    description: "Security scanning, monitoring, and protection tools",
    icon: "shield",
  },
  {
    name: "Data & Analytics",
    slug: "data-analytics",
    description: "Data processing, visualization, and reporting",
    icon: "bar-chart",
  },
];

for (const cat of categoryData) {
  db.run(sql`INSERT INTO categories (name, slug, description, icon)
    VALUES (${cat.name}, ${cat.slug}, ${cat.description}, ${cat.icon})
    ON CONFLICT(slug) DO UPDATE SET
      name = excluded.name,
      description = excluded.description,
      icon = excluded.icon`);
}

// Clear old skills before re-seeding
db.run(sql`DELETE FROM skills`);

// Insert skills
const skillData = [
  // --- Productivity ---
  {
    name: "Cognitive Memory",
    slug: "cognitive-memory",
    description:
      "Persistent memory layer for AI agents. Stores context, preferences, and conversation history across sessions. Enables agents to recall past interactions and build on previous work without losing context.",
    shortDescription:
      "Persistent memory and context recall for AI agents",
    author: "icemilo414",
    categorySlug: "productivity",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/icemilo414/cognitive-memory",
    securityRating: "safe",
    permissionsRequired: "File system read/write",

    featured: 1,
  },
  {
    name: "Self Improving Agent",
    slug: "self-improving-agent",
    description:
      "Captures learnings, errors, and corrections to enable continuous improvement. Tracks what works and what fails across sessions, building a knowledge base that makes your agent smarter over time.",
    shortDescription:
      "Continuous improvement through learning capture and error tracking",
    author: "pskoett",
    categorySlug: "productivity",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/pskoett/self-improving-agent",
    securityRating: "safe",
    permissionsRequired: "File system read/write",

    featured: 0,
  },
  {
    name: "Pndr",
    slug: "pndr",
    description:
      "Connects your agent to Pndr, a personal productivity app with ideas, tasks, journal, habits, package tracking and lists, over MCP. Pndr's free tier is read-only; write access needs a paid Pro plan.",
    shortDescription:
      "Pndr productivity app (tasks, journal, habits) via MCP",
    author: "dgershman",
    categorySlug: "productivity",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/dgershman/pndr",
    securityRating: "safe",
    permissionsRequired: "Pndr account, network access",

    featured: 0,
  },
  {
    name: "Donotify Voice Call Reminder",
    slug: "donotify-voice-call-reminder",
    description:
      "Send immediate voice call reminders or schedule future calls via DoNotify. Perfect for time-sensitive notifications, appointment reminders, and urgent alerts that need to cut through the noise of text-based notifications.",
    shortDescription:
      "Voice call reminders via DoNotify — instant or scheduled",
    author: "MicahelE",
    categorySlug: "communication",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/MicahelE/donotify-voice-call-reminder",
    securityRating: "safe",
    permissionsRequired: "DoNotify API key, network access",

    featured: 1,
  },
  // --- Development ---
  {
    name: "GitHub",
    slug: "github",
    description:
      "Interact with GitHub using the gh CLI. Use gh issue, gh pr, gh run, and gh api for issues, pull requests, CI runs, and advanced queries. Streamlines the entire GitHub workflow from your terminal.",
    shortDescription:
      "GitHub CLI integration for issues, PRs, and CI runs",
    author: "steipete",
    categorySlug: "development",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/steipete/github",
    securityRating: "safe",
    permissionsRequired: "GitHub API token, network access",

    featured: 1,
  },
  {
    name: "PR Reviewer",
    slug: "pr-reviewer",
    description:
      "Automated pull request review powered by AI. Analyzes diffs for bugs, security issues, performance problems, and style inconsistencies. Posts inline review comments directly on GitHub PRs.",
    shortDescription:
      "AI-powered pull request review with inline comments",
    author: "briancolinger",
    categorySlug: "development",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/briancolinger/pr-reviewer",
    securityRating: "safe",
    permissionsRequired: "Repository read access, GitHub API token",

    featured: 1,
  },
  {
    name: "Debug Pro",
    slug: "debug-pro",
    description:
      "Advanced debugging assistant that analyzes stack traces, logs, and error messages. Identifies root causes, suggests fixes, and can apply patches automatically. Supports Node.js, Python, and more.",
    shortDescription:
      "AI debugging with root cause analysis and auto-fix suggestions",
    author: "cmanfre7",
    categorySlug: "development",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/cmanfre7/debug-pro",
    securityRating: "safe",
    permissionsRequired: "File system read, process inspection",

    featured: 0,
  },
  {
    name: "Git Essentials",
    slug: "git-essentials",
    description:
      "Streamlined Git workflow tools. Generates semantic commit messages, manages branches, handles interactive rebasing, and creates well-structured pull requests. Works with GitHub, GitLab, and Bitbucket.",
    shortDescription:
      "Semantic commits, branch management, and PR creation",
    author: "arnarsson",
    categorySlug: "development",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/arnarsson/git-essentials",
    securityRating: "safe",
    permissionsRequired: "Git repository access",

    featured: 1,
  },
  {
    name: "Backend Patterns",
    slug: "backend-patterns",
    description:
      "Scaffolds backend services following proven architectural patterns. Generates API routes, database schemas, middleware, and tests. Supports Express, FastAPI, and other popular frameworks.",
    shortDescription:
      "Backend scaffolding with proven architectural patterns",
    author: "charmmm718",
    categorySlug: "development",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/charmmm718/backend-patterns",
    securityRating: "safe",
    permissionsRequired: "File system read/write",

    featured: 0,
  },
  // --- Communication ---
  {
    name: "Slack",
    slug: "slack",
    description:
      "Teaches the agent to use OpenClaw's slack tool for actions such as reacting to messages and pinning or unpinning items in Slack channels and DMs. Use it alongside the Slack channel, which handles the connection itself.",
    shortDescription:
      "Slack actions (reactions, pins) via OpenClaw's slack tool",
    author: "steipete",
    categorySlug: "communication",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/steipete/slack",
    securityRating: "caution",
    permissionsRequired: "Slack bot token, network access",

    featured: 0,
  },
  {
    name: "Voice Reply",
    slug: "voice-reply",
    description:
      "Local text-to-speech using Piper voices via sherpa-onnx. Runs fully offline with no API keys. Linux only; needs sherpa-onnx, Piper voice models and ffmpeg, installed with the skill's own install script.",
    shortDescription:
      "Offline local text-to-speech (Linux only)",
    author: "stolot0mt0m",
    categorySlug: "communication",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/stolot0mt0m/voice-reply",
    securityRating: "safe",
    permissionsRequired: "Local audio tools; install script runs with sudo",

    featured: 0,
  },
  // --- Automation ---
  {
    name: "Deploy Agent",
    slug: "deploy-agent",
    description:
      "Multi-step deployment agent for full-stack apps: build, test, push to GitHub and deploy to Cloudflare Pages, asking for human approval at each step.",
    shortDescription:
      "Build, test and deploy to Cloudflare Pages with approval at each step",
    author: "sherajdev",
    categorySlug: "automation",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/sherajdev/deploy-agent",
    securityRating: "caution",
    permissionsRequired: "GitHub and Cloudflare credentials, shell, network access",

    featured: 0,
  },
  {
    name: "Docker Sandbox",
    slug: "docker-sandbox",
    description:
      "Run AI agent tasks in isolated Docker containers. Provides a safe execution environment for untrusted code, file operations, and system commands. Includes resource limits and network isolation.",
    shortDescription:
      "Isolated Docker containers for safe AI agent execution",
    author: "gitgoodordietrying",
    categorySlug: "automation",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/gitgoodordietrying/docker-sandbox",
    securityRating: "caution",
    permissionsRequired: "Docker socket access",

    featured: 0,
  },
  // --- Security ---
  {
    name: "Skill Vetting",
    slug: "skill-vetting",
    description:
      "Automated security analysis for OpenClaw skills. Scans skill source code for malicious patterns, excessive permissions, obfuscated code, and known vulnerabilities. Generates security reports with risk ratings.",
    shortDescription:
      "Automated security scanning and vetting for OpenClaw skills",
    author: "eddygk",
    categorySlug: "security",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/eddygk/skill-vetting",
    securityRating: "safe",
    permissionsRequired: "File system read, network access for CVE database",

    featured: 1,
  },
  {
    name: "Side Peace",
    slug: "side-peace",
    description:
      "Minimal, secure handoff of secrets to the agent, with zero external dependencies.",
    shortDescription:
      "Minimal secure secret handoff",
    author: "bitbrujo",
    categorySlug: "security",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/bitbrujo/side-peace",
    securityRating: "safe",
    permissionsRequired: "Handles secrets you pass to it",

    featured: 0,
  },
  {
    name: "Emergency Rescue",
    slug: "emergency-rescue",
    description:
      "Recovery tool for when AI agents go off the rails. Provides kill switches, state rollback, and system restoration. Monitors resource usage and can automatically halt runaway processes.",
    shortDescription:
      "Kill switches and state rollback for runaway AI agents",
    author: "gitgoodordietrying",
    categorySlug: "security",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/gitgoodordietrying/emergency-rescue",
    securityRating: "safe",
    permissionsRequired: "Process management, file system read/write",

    featured: 0,
  },
  // --- Data & Analytics ---
  {
    name: "Exa Web Search Free",
    slug: "exa-web-search-free",
    description:
      "Free web search integration powered by the Exa API. Provides semantic search results with content snippets, summaries, and source links. Ideal for research tasks and information gathering.",
    shortDescription:
      "Free semantic web search via the Exa API",
    author: "whiteknight07",
    categorySlug: "data-analytics",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/whiteknight07/exa-web-search-free",
    securityRating: "safe",
    permissionsRequired: "Network access",

    featured: 0,
  },
  {
    name: "Financial Calculator",
    slug: "financial-calculator",
    description:
      "Comprehensive financial calculations including loan amortization, investment returns, tax estimates, and budget analysis. Supports multiple currencies and provides clear breakdowns of results.",
    shortDescription:
      "Loan, investment, and budget calculations with detailed breakdowns",
    author: "tarigha",
    categorySlug: "data-analytics",
    githubUrl: null,
    clawhubUrl: "https://clawhub.ai/tarigha/financial-calculator",
    securityRating: "safe",
    permissionsRequired: "None",

    featured: 0,
  },
];

for (const s of skillData) {
  db.run(sql`INSERT INTO skills (name, slug, description, short_description, author, category_slug, github_url, clawhub_url, security_rating, permissions_required, featured, created_at, updated_at)
    VALUES (${s.name}, ${s.slug}, ${s.description}, ${s.shortDescription}, ${s.author}, ${s.categorySlug}, ${s.githubUrl}, ${s.clawhubUrl}, ${s.securityRating}, ${s.permissionsRequired}, ${s.featured}, ${now}, ${now})
    ON CONFLICT(slug) DO UPDATE SET
      name = excluded.name,
      description = excluded.description,
      short_description = excluded.short_description,
      author = excluded.author,
      category_slug = excluded.category_slug,
      github_url = excluded.github_url,
      clawhub_url = excluded.clawhub_url,
      security_rating = excluded.security_rating,
      permissions_required = excluded.permissions_required,
      featured = excluded.featured,
      updated_at = excluded.updated_at`);
}

// ponytail: one-off cleanup; pkiv/browse no longer exists on ClawHub (checked 2026-12-14). Safe to delete this line later.
db.run(sql`DELETE FROM skills WHERE slug = 'browse'`);

console.log(`Seeded ${categoryData.length} categories and ${skillData.length} skills.`);
sqlite.close();
