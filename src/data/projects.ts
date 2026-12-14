import leetcodeScreenshot from '../assets/projects/leetcode-daily-screenshot.png'
import personalAiScreenshot from '../assets/projects/personal-ai-screenshot.png'

export type ProjectStatus = 'Live' | 'MVP' | 'In Development' | 'Configured' | 'Foundational'

export interface ArchitectureNode {
  id: string
  label: string
  layer: string
  detail: string
}

export interface ProjectCaseStudy {
  problem: string
  objective: string
  architectureSummary: string
  architectureNodes: ArchitectureNode[]
  technologies: string[]
  verifiedFeatures: string[]
  challengesAndSolutions: Array<{
    challenge: string
    solution: string
  }>
  currentStatus: string
}

export interface ProjectItem {
  slug: string
  index: string
  title: string
  subtitle: string
  categoryTag: string
  status: ProjectStatus
  statusLabel: string
  conciseDescription: string
  highlights: string[]
  coldStartNote?: string
  stack: string[]
  screenshot?: string
  screenshotAlt?: string
  visualCaption: string
  previewType?: 'finsight' | 'voxa' | 'civicsphere' | 'bank'
  githubUrl?: string
  githubLabel?: string
  liveUrl?: string
  backendUrl?: string
  caseStudy: ProjectCaseStudy
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'multi-agent-financial-research',
    index: '01',
    title: 'FinSightAI — Multi-Agent Financial Research System',
    subtitle: 'Runnable MVP · AI Financial Document Analysis',
    categoryTag: 'PYTHON · FASTAPI · REACT · MONGODB · DOCKER',
    status: 'MVP',
    statusLabel: 'Runnable MVP',
    conciseDescription:
      'A full-stack AI-powered financial research platform that analyzes financial documents through coordinated AI agents. It extracts financial metrics, identifies potential red flags, supports company comparisons, answers research questions with source citations, and generates analyst-style PDF reports.',
    highlights: [
      'PDF ingestion & parsing',
      'Financial metric extraction',
      'Cited red-flag detection',
      'Company comparison & Q&A',
      'PDF report generation',
    ],
    stack: ['Python', 'FastAPI', 'React', 'MongoDB', 'Groq / Gemini LLMs', 'Docker'],
    visualCaption: 'github.com/VadlaSumanjali/multi-agent-financial-research · Runnable MVP',
    previewType: 'finsight',
    githubUrl: 'https://github.com/VadlaSumanjali/multi-agent-financial-research',
    githubLabel: 'GitHub Repository',
    caseStudy: {
      problem:
        'Manual analysis of lengthy financial filings across multiple companies makes metric extraction, red-flag checks, and evidence-backed synthesis slow and error-prone.',
      objective:
        'Build a full-stack multi-agent financial research MVP with Python, FastAPI, React, MongoDB, and Docker for page-preserving PDF parsing, metric extraction, cited Q&A, comparisons, and PDF report generation.',
      architectureSummary:
        'A React + Vite frontend connects to a FastAPI backend backed by MongoDB (`motor`/`pymongo`) and Docker Compose. Documents are parsed with PyMuPDF, indexed via local lexical + hashed embeddings, synthesized with Groq or Gemini APIs, and exported with ReportLab.',
      architectureNodes: [
        {
          id: 'ui',
          label: 'React + Vite UI',
          layer: 'Frontend',
          detail: 'Workspaces, filing upload, comparisons, and cited research views.',
        },
        {
          id: 'api',
          label: 'FastAPI Agents & RAG',
          layer: 'Backend Services',
          detail: 'PyMuPDF parsing, metric ratios, red-flag checks, and ReportLab PDF export.',
        },
        {
          id: 'db',
          label: 'MongoDB',
          layer: 'Persistence',
          detail: 'Stores workspaces, parsed document chunks, and extracted filing data.',
        },
        {
          id: 'llm',
          label: 'LLM Synthesis',
          layer: 'Groq / Google GenAI',
          detail: 'Generates citation-backed research responses and risk summaries.',
        },
      ],
      technologies: ['Python', 'FastAPI', 'React', 'MongoDB', 'Groq', 'Google GenAI', 'Docker'],
      verifiedFeatures: [
        'FastAPI backend with MongoDB repositories and React/Vite workspace UI.',
        'Page-preserving PDF parsing (PyMuPDF) and local hybrid retrieval.',
        'Financial metric extraction preserving reported units and page/chunk evidence.',
        'Cited red-flag checks covering filing language, debt, margin, liquidity, and cash flow.',
        'Company financial comparisons and ReportLab analyst-style PDF report generation.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Keeping multi-document research answers traceable to exact filing pages.',
          solution:
            'Preserved page/chunk identifiers across parsing, retrieval, metric derivation, and PDF appendices.',
        },
        {
          challenge: 'Remaining production gaps noted in the MVP roadmap.',
          solution:
            'Clearly documented remaining MVP scope: audited cross-format table extraction, persistent chat history, auth, and dedicated production vector DB.',
        },
      ],
      currentStatus:
        'Runnable MVP via Docker Compose / local dev setup; remaining production gaps are documented in the repository README.',
    },
  },
  {
    slug: 'leetcode-daily',
    index: '02',
    title: 'LeetCode Daily',
    subtitle: 'LeetCode Daily — DSA Automation',
    categoryTag: 'JAVA 21 · SPRING BOOT · REACT · POSTGRESQL',
    status: 'Live',
    statusLabel: 'Live on Vercel',
    conciseDescription:
      'A DSA practice automation platform that helps developers maintain consistent coding practice through automated daily problem assignments, progress tracking, completion history, and AI-powered hints.',
    highlights: [
      'Automated daily assignments',
      'Topic-based DSA practice',
      'Progress tracking & carry-forward',
      'AI-powered hints',
      'Scheduled email notifications',
    ],
    stack: ['Java 21', 'Spring Boot', 'React', 'Supabase', 'PostgreSQL', 'Gemini API'],
    screenshot: leetcodeScreenshot,
    screenshotAlt:
      'Live screenshot of LeetCode Daily showing daily problem assignments, completion status, and Gemini AI hints.',
    visualCaption: 'leetcode-automation.vercel.app',
    githubUrl: 'https://github.com/VadlaSumanjali/leetcode_automation',
    githubLabel: 'GitHub Repository',
    liveUrl: 'https://leetcode-automation.vercel.app',
    backendUrl: 'https://leetcode-automation-1ksh.onrender.com',
    caseStudy: {
      problem:
        'Consistent Data Structures and Algorithms practice breaks down when daily selection, pending problem carry-forward, and review reminders are managed manually.',
      objective:
        'Build a full-stack Java 21 and Spring Boot platform with automated daily problem scheduling, progress tracking, pending carry-forward, scheduled email delivery, and Gemini AI hints.',
      architectureSummary:
        'React frontend hosted on Vercel calls a Java 21 Spring Boot REST API deployed on Render. Persists plans and completion history alongside Spring Scheduler + JavaMailSender 6:00 AM Gmail notifications and Gemini API progressive hints.',
      architectureNodes: [
        {
          id: 'ui',
          label: 'React Dashboard',
          layer: 'Vercel Frontend',
          detail: 'Daily assignments, topic filters, completion toggles, and AI hint views.',
        },
        {
          id: 'spring',
          label: 'Java 21 + Spring Boot',
          layer: 'Render Backend',
          detail: 'REST APIs, Spring Scheduler daily assignments, and JavaMailSender dispatch.',
        },
        {
          id: 'db',
          label: 'Supabase / PostgreSQL',
          layer: 'Persistence',
          detail: 'Stores problem plans, solved history, delivery logs, and pending carry-forward.',
        },
        {
          id: 'ai',
          label: 'Gemini API',
          layer: 'AI Hints',
          detail: 'Supplies incremental hints aligned to daily practice sets.',
        },
      ],
      technologies: ['Java 21', 'Spring Boot', 'React', 'Supabase', 'PostgreSQL', 'Gemini API'],
      verifiedFeatures: [
        'Automated daily problem scheduling and carry-forward of unresolved pending problems.',
        'Topic-based DSA practice dashboard with completed and pending history.',
        'Scheduled morning email delivery implemented via Spring Scheduler and JavaMailSender.',
        'Progressive problem hints integrated with the Google Gemini API.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Keeping pending daily problems cleanly tracked across consecutive practice days.',
          solution:
            'Implemented explicit carry-forward status rules backed by persisted relational state.',
        },
      ],
      currentStatus:
        'Live frontend deployed on Vercel with backend API hosted on Render.',
    },
  },
  {
    slug: 'voxa',
    index: '03',
    title: 'Voxa',
    subtitle: 'Voxa — AI Desktop Voice Assistant',
    categoryTag: 'ELECTRON · REACT · ACTIVE PROTOTYPE',
    status: 'In Development',
    statusLabel: 'In Development',
    conciseDescription:
      'An AI-powered desktop voice assistant prototype built with Electron and React, exploring voice interaction, personal task automation, and desktop application workflows.',
    highlights: [
      'Electron desktop shell & tray',
      'React desktop interface',
      'Push-to-talk voice exploration',
      'Task automation workflows',
    ],
    stack: ['Electron', 'React', 'JavaScript', 'AI integrations'],
    visualCaption: 'github.com/VadlaSumanjali/VoiceAgent · In Development',
    previewType: 'voxa',
    githubUrl: 'https://github.com/VadlaSumanjali/VoiceAgent',
    githubLabel: 'GitHub Repository',
    caseStudy: {
      problem:
        'Exploring how voice interaction and personal productivity workflows can operate natively inside an Electron desktop assistant rather than browser tabs.',
      objective:
        'Prototype an Electron and React desktop assistant exploring voice capture, global shortcuts, system tray lifecycle, and modular AI task workflows.',
      architectureSummary:
        'Located in the VoiceAgent repository combining an Electron desktop shell (`desktop/` with system tray, global `Ctrl+Space` shortcut, DPAPI credential vault) and React Vite renderer (`frontend/` with `Ctrl+K` command palette and productivity views).',
      architectureNodes: [
        {
          id: 'renderer',
          label: 'React Desktop UI',
          layer: 'Frontend',
          detail: 'Command palette, voice status panel, tasks, calendar, and settings views.',
        },
        {
          id: 'shell',
          label: 'Electron Main & Tray',
          layer: 'Desktop Shell',
          detail: 'Window lifecycle, global shortcuts, and secure IPC bridge.',
        },
        {
          id: 'ai',
          label: 'Voice & AI Modules',
          layer: 'Active Prototype',
          detail: 'Experimental voice loop and task orchestration integrations.',
        },
      ],
      technologies: ['Electron', 'React', 'JavaScript', 'AI integrations'],
      verifiedFeatures: [
        'Electron desktop window wrapper with tray integration and push-to-talk shortcuts.',
        'React desktop renderer with dashboard, voice status views, and command palette.',
        'Clearly designated as In Development while voice and task workflows evolve.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Separating responsive desktop UI state from system-level audio and process bridges.',
          solution:
            'Isolated Electron main/preload orchestration from the React interface over typed IPC.',
        },
      ],
      currentStatus:
        'In Development — source code active in the VoiceAgent GitHub repository without a public live deployment.',
    },
  },
  {
    slug: 'civicsphere',
    index: '04',
    title: 'CivicSphere',
    subtitle: 'CivicSphere — Smart Citizen Complaint Management',
    categoryTag: 'JAVA 21 · SPRING BOOT · SECURITY · JSON STORAGE',
    status: 'Configured',
    statusLabel: 'Spring Boot · Render Blueprint',
    conciseDescription:
      'A smart citizen complaint management platform designed to help citizens submit and track civic complaints while supporting the identification of recurring civic issues.',
    highlights: [
      'Citizen complaint submission',
      'Complaint status tracking',
      'Administrative workflows',
      'Recurring civic issue detection',
      'Data-driven monitoring',
    ],
    stack: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'HTML',
      'CSS',
      'JavaScript',
      'JSON File Storage',
    ],
    visualCaption: 'github.com/VadlaSumanjali/CivicSphere',
    previewType: 'civicsphere',
    githubUrl: 'https://github.com/VadlaSumanjali/CivicSphere',
    githubLabel: 'GitHub Repository',
    caseStudy: {
      problem:
        'Local municipal issues frequently receive duplicate complaints without transparent status lifecycles or automated detection of recurring problem hotspots.',
      objective:
        'Build a self-contained Spring Boot web platform for citizens to submit geotagged complaints and for administrators to manage workflows and verify recurring civic issues.',
      architectureSummary:
        'Built with Java 21, Spring Boot 3.3.5, and Spring Security (BCrypt, CSRF, `CITIZEN`/`ADMIN` RBAC), serving static HTML/CSS/JavaScript portals (`static/`) backed by concurrent thread-safe JSON file persistence (`ReentrantReadWriteLock`) and a `render.yaml` Docker blueprint.',
      architectureNodes: [
        {
          id: 'frontend',
          label: 'Citizen & Admin UI',
          layer: 'HTML · CSS · JS',
          detail: 'Complaint submission, lifecycle tracking, and admin analytics dashboard.',
        },
        {
          id: 'backend',
          label: 'Spring Boot + Security',
          layer: 'Java 21 REST APIs',
          detail: 'Authentication, department triage, CSRF validation, and audit logs.',
        },
        {
          id: 'recurrence',
          label: 'Recurrence Engine',
          layer: 'Rule-Based Scoring',
          detail: 'Matches category equality, Haversine GPS distance, and text similarity.',
        },
        {
          id: 'storage',
          label: 'Concurrent JSON Storage',
          layer: 'Zero-DB Persistence',
          detail: 'Thread-safe atomic JSON persistence with Render Docker blueprint (`render.yaml`).',
        },
      ],
      technologies: [
        'Java 21',
        'Spring Boot',
        'Spring Security',
        'HTML',
        'CSS',
        'JavaScript',
        'JSON File Storage',
      ],
      verifiedFeatures: [
        'Citizen complaint filing with location details, landmark, and photo upload support.',
        'End-to-end complaint lifecycle (`SUBMITTED` → `UNDER_REVIEW` → `ASSIGNED` → `IN_PROGRESS` → `RESOLVED` → `CLOSED`).',
        'Admin command center with department assignment and audit history tracking.',
        'Automated recurring civic issue detection and verification queue (`RecurrenceService`).',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Supporting concurrent reads and writes cleanly without external database setup.',
          solution:
            'Implemented atomic JSON file storage guarded by `ReentrantReadWriteLock` (`JsonStorage.java`).',
        },
        {
          challenge: 'Detecting recurring complaints reliably across nearby citizen reports.',
          solution:
            'Combined category matching, Haversine distance thresholds, and text similarity scoring (`RecurrenceEngineTest`).',
        },
      ],
      currentStatus:
        'Verified full-stack Spring Boot codebase with `Dockerfile` and `render.yaml` on GitHub; live Render endpoint could not be confirmed online (`civicsphere-rho.vercel.app` returned 404).',
    },
  },
  {
    slug: 'personal-ai',
    index: '05',
    title: 'Personal AI',
    subtitle: 'Personal AI — Hybrid RAG Chatbot',
    categoryTag: 'PYTHON · FASTAPI · CHROMADB · GEMINI · RAG',
    status: 'Live',
    statusLabel: 'Live on Render',
    conciseDescription:
      'A personal knowledge assistant that uses Retrieval-Augmented Generation to retrieve relevant information from personal notes and generate context-aware responses using AI.',
    highlights: [
      'Personal knowledge ingestion',
      'Semantic vector retrieval',
      'Context-aware responses',
      'Grounded RAG answers',
    ],
    coldStartNote:
      'Free-tier Render instance — may take approximately 30–50 seconds to wake on first load.',
    stack: ['Python', 'FastAPI', 'ChromaDB', 'Gemini API', 'RAG'],
    screenshot: personalAiScreenshot,
    screenshotAlt:
      'Live screenshot of Personal AI showing the chat workspace, knowledge base sidebar, and Gemini API status.',
    visualCaption: 'personal-ai-frontend-d3j8.onrender.com',
    githubUrl: 'https://github.com/VadlaSumanjali/personal-ai',
    githubLabel: 'GitHub Repository',
    liveUrl: 'https://personal-ai-frontend-d3j8.onrender.com',
    backendUrl: 'https://personal-ai-backend-an66.onrender.com',
    caseStudy: {
      problem:
        'Personal Markdown study notes grow quickly across folders, making manual lookup slow while generic LLM prompts answer without private note context.',
      objective:
        'Build a retrieval-augmented knowledge assistant using Python, FastAPI, ChromaDB, and the Gemini API to retrieve relevant note chunks and stream grounded responses.',
      architectureSummary:
        'React frontend communicates via REST with a Python FastAPI service hosted on Render. Markdown files in `knowledge-base/` are chunked, embedded with cloud embeddings into ChromaDB, and passed as grounded context to Gemini.',
      architectureNodes: [
        {
          id: 'client',
          label: 'React Chat Workspace',
          layer: 'Render Frontend',
          detail: 'Conversation sidebar, Knowledge Base search, and RAG Sources inspector.',
        },
        {
          id: 'api',
          label: 'FastAPI Backend',
          layer: 'Render Service',
          detail: 'Coordinates Markdown chunking, similarity retrieval, and Gemini requests.',
        },
        {
          id: 'vector',
          label: 'ChromaDB',
          layer: 'Vector Persistence',
          detail: 'Stores model-scoped embeddings for semantic similarity lookup.',
        },
        {
          id: 'llm',
          label: 'Gemini API',
          layer: 'Response Synthesis',
          detail: 'Generates context-aware answers grounded in retrieved snippets.',
        },
      ],
      technologies: ['Python', 'FastAPI', 'ChromaDB', 'Gemini API', 'RAG'],
      verifiedFeatures: [
        'Personal Markdown note ingestion and re-indexing workflows.',
        'Semantic vector similarity search backed by ChromaDB.',
        'Context-aware grounded responses with collapsible RAG Sources inspection.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Guarding against embedding dimension mismatches across model configurations.',
          solution:
            'Scoped ChromaDB collections cleanly by provider, model, and dimension in `knowledge_base_service.py`.',
        },
      ],
      currentStatus:
        'Deployed live on Render (frontend & backend) with public source code on GitHub.',
    },
  },
  {
    slug: 'bank-account-management',
    index: '06',
    title: 'Bank Account Management System',
    subtitle: 'Core Java · Object-Oriented Systems',
    categoryTag: 'CORE JAVA · OOP · ENCAPSULATION',
    status: 'Foundational',
    statusLabel: 'Core Java · GitHub',
    conciseDescription:
      'A Core Java application demonstrating object-oriented programming concepts and basic banking operations through structured application logic.',
    highlights: [
      'Account instantiation & getters',
      'Encapsulated balance state',
      'Deposit & balance enquiry',
      'Withdrawal & balance check',
    ],
    stack: ['Core Java', 'OOP'],
    visualCaption: 'github.com/VadlaSumanjali/javaEclipse · src/Bank/',
    previewType: 'bank',
    githubUrl: 'https://github.com/VadlaSumanjali/javaEclipse',
    githubLabel: 'GitHub Repository',
    caseStudy: {
      problem:
        'Basic banking operations require encapsulating sensitive account attributes cleanly while preventing withdrawals when funds are insufficient.',
      objective:
        'Demonstrate Core Java object-oriented fundamentals through an encapsulated `BankAccount` model and an executable `BankProcessor` transaction flow.',
      architectureSummary:
        'Implemented in `VadlaSumanjali/javaEclipse` (`src/Bank/BankAccount.java` and `src/Bank/BankProcessor.java`), encapsulating private `accountNumber`, `accountHolder`, and `balance` fields with constructor initialization, deposit, withdrawal guard (`balance >= amount`), and balance enquiries.',
      architectureNodes: [
        {
          id: 'entity',
          label: 'BankAccount.java',
          layer: 'Domain Model',
          detail: 'Private accountNumber, accountHolder, and balance with encapsulation.',
        },
        {
          id: 'ops',
          label: 'Account Operations',
          layer: 'Transaction Logic',
          detail: 'deposit(amount), getBalance(), and withDraw(amount) guard checks.',
        },
        {
          id: 'runner',
          label: 'BankProcessor.java',
          layer: 'Entry Point',
          detail: 'Executes account creation, deposits, valid withdrawals, and over-limit checks.',
        },
      ],
      technologies: ['Core Java', 'OOP'],
      verifiedFeatures: [
        'Encapsulated `BankAccount` class with private `accountNumber`, `accountHolder`, and `balance`.',
        'Deposit processing and balance enquiry methods (`deposit()`, `getBalance()`).',
        'Withdrawal operation verifying `balance >= amount` and logging insufficient balance.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Preventing negative account balances on excessive withdrawal requests.',
          solution:
            'Added an explicit `balance >= amount` guard inside `withDraw(double amount)` before mutating state.',
        },
      ],
      currentStatus:
        'Completed Core Java console project in the `VadlaSumanjali/javaEclipse` repository (`src/Bank/`).',
    },
  },
]

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug)
}
