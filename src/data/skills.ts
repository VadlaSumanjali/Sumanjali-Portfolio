export type SkillChapterId = 'backend' | 'frontend' | 'databases' | 'ai-tools'

export interface SkillItem {
  id: string
  name: string
  explanation: string
}

export interface SkillChapter {
  id: SkillChapterId
  index: string
  categoryLabel: string
  heroWord: string
  description: string
  skills: SkillItem[]
}

export const SKILL_CHAPTERS: SkillChapter[] = [
  {
    id: 'backend',
    index: '01',
    categoryLabel: 'BACKEND ENGINEERING',
    heroWord: 'JAVA.',
    description: 'Building backend services, application logic, and API integrations.',
    skills: [
      {
        id: 'java',
        name: 'Java',
        explanation: 'Primary object-oriented language for building backend applications.',
      },
      {
        id: 'core-java',
        name: 'Core Java',
        explanation: 'Strong foundations in OOP, collections, exceptions, and clean architecture.',
      },
      {
        id: 'spring-boot',
        name: 'Spring Boot',
        explanation: 'Used to develop backend services and REST APIs.',
      },
      {
        id: 'rest-apis',
        name: 'REST APIs',
        explanation: 'Designing predictable HTTP endpoints and structured JSON service contracts.',
      },
      {
        id: 'jdbc',
        name: 'JDBC',
        explanation: 'Connecting Java application logic directly with relational databases.',
      },
      {
        id: 'python',
        name: 'Python',
        explanation: 'Used for backend services, document processing, and AI workflows.',
      },
      {
        id: 'fastapi',
        name: 'FastAPI',
        explanation: 'High-performance Python framework powering RAG and AI service endpoints.',
      },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    categoryLabel: 'FRONTEND DEVELOPMENT',
    heroWord: 'REACT.',
    description: 'Creating responsive interfaces and interactive web applications.',
    skills: [
      {
        id: 'html',
        name: 'HTML',
        explanation: 'Semantic page structure and accessible web document markup.',
      },
      {
        id: 'css',
        name: 'CSS',
        explanation: 'Responsive layouts, typography systems, and smooth visual transitions.',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        explanation: 'Client-side interactivity, async API requests, and desktop UI logic.',
      },
      {
        id: 'react',
        name: 'React',
        explanation: 'Used to build responsive frontend interfaces.',
      },
    ],
  },
  {
    id: 'databases',
    index: '03',
    categoryLabel: 'DATABASES & STORAGE',
    heroWord: 'DATA.',
    description: 'Working with relational databases, persistence, and vector retrieval.',
    skills: [
      {
        id: 'sql',
        name: 'SQL',
        explanation: 'Structured querying, schema design, and relational data operations.',
      },
      {
        id: 'mysql',
        name: 'MySQL',
        explanation: 'Relational database management integrated with Java backend applications.',
      },
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        explanation: 'Used for relational data storage.',
      },
      {
        id: 'supabase',
        name: 'Supabase',
        explanation: 'Managed PostgreSQL persistence powering full-stack web workflows.',
      },
      {
        id: 'chromadb',
        name: 'ChromaDB',
        explanation: 'Vector database storing semantic embeddings for RAG retrieval.',
      },
    ],
  },
  {
    id: 'ai-tools',
    index: '04',
    categoryLabel: 'AI & DEVELOPMENT TOOLS',
    heroWord: 'APPLIED AI.',
    description: 'Integrating AI capabilities and using modern development tools.',
    skills: [
      {
        id: 'gemini-api',
        name: 'Gemini API',
        explanation: 'Used for AI-powered application integrations.',
      },
      {
        id: 'rag-fundamentals',
        name: 'RAG Fundamentals',
        explanation: 'Grounding AI responses through document chunking and semantic retrieval.',
      },
      {
        id: 'git',
        name: 'Git',
        explanation: 'Version control for clean branching and incremental code history.',
      },
      {
        id: 'github',
        name: 'GitHub',
        explanation: 'Code hosting, collaboration, and automated project workflows.',
      },
      {
        id: 'postman',
        name: 'Postman',
        explanation: 'Testing and validating REST API endpoints and JSON payloads.',
      },
      {
        id: 'maven',
        name: 'Maven',
        explanation: 'Dependency management and build automation for Java and Spring Boot.',
      },
    ],
  },
]
