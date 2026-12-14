export interface ExperienceHighlight {
  id: string
  index: string
  role: string
  organization: string
  type: 'Internship' | 'Virtual Internship'
  summary: string
}

export interface JourneyMilestone {
  id: string
  stage: string
  period: string
  title: string
  subtitle: string
  summary: string
  tags: string[]
}

export const EXPERIENCE_HIGHLIGHTS: ExperienceHighlight[] = [
  {
    id: 'exp-wysele',
    index: '01',
    role: 'Full Stack AI Intern',
    organization: 'Wysele Technologies',
    type: 'Internship',
    summary:
      'Hands-on internship experience focused on full-stack application development and AI-integrated software workflows.',
  },
  {
    id: 'exp-infosys',
    index: '02',
    role: 'Infosys Springboard Virtual Internship 7.0',
    organization: 'Infosys Springboard',
    type: 'Virtual Internship',
    summary:
      'Virtual internship program focused on structured software development training and applied technical foundations.',
  },
]

export const DEVELOPMENT_MILESTONES: JourneyMilestone[] = [
  {
    id: 'milestone-core-foundations',
    stage: 'STAGE 01 · CORE FOUNDATIONS',
    period: 'Foundations',
    title: 'Core Foundations',
    subtitle: 'Java · OOP · JDBC · SQL · Bank Account Management',
    summary:
      'Built strong object-oriented foundations in Core Java with strict encapsulation, JDBC database connectivity, SQL CRUD queries, and domain validation rules.',
    tags: ['Java', 'OOP', 'JDBC', 'SQL', 'Bank Account Management'],
  },
  {
    id: 'milestone-fullstack',
    stage: 'STAGE 02 · FULL-STACK DEVELOPMENT',
    period: 'Web Systems',
    title: 'Full-Stack Development',
    subtitle: 'Java 21 · Spring Boot · React · REST APIs · PostgreSQL · Supabase',
    summary:
      'Scaled into end-to-end Java full-stack web applications using Java 21, Spring Boot REST APIs, React UIs, and PostgreSQL/Supabase relational persistence.',
    tags: ['Java 21', 'Spring Boot', 'React', 'REST APIs', 'PostgreSQL', 'Supabase'],
  },
  {
    id: 'milestone-applied-ai',
    stage: 'STAGE 03 · APPLIED AI INTEGRATION',
    period: 'RAG & Synthesis',
    title: 'Applied AI Integration',
    subtitle: 'Python · FastAPI · ChromaDB · RAG · Gemini API',
    summary:
      'Implemented semantic knowledge retrieval and grounded LLM workflows combining Python, FastAPI, ChromaDB vector search, and the Gemini API.',
    tags: ['Python', 'FastAPI', 'ChromaDB', 'RAG', 'Gemini API'],
  },
  {
    id: 'milestone-active-prototyping',
    stage: 'STAGE 04 · ACTIVE PROTOTYPING',
    period: 'In Development',
    title: 'Active Prototyping',
    subtitle: 'Electron · React · JavaScript · Voxa',
    summary:
      'Exploring desktop assistant architecture in Voxa using Electron, React, and JavaScript to prototype voice interaction and personal task workflows.',
    tags: ['Electron', 'React', 'JavaScript', 'Voxa'],
  },
]
