export interface ProfileData {
  name: string
  wordmark: string
  initials: string
  role: string
  degreeLine: string
  heroHeadlineLine1: string
  heroHeadlineLine2: string
  heroDescription: string
  avatarUrl: string
  avatarAlt: string
  resumeUrl: string
  education: {
    degree: string
    institution: string
    location: string
    expectedGraduation: string
  }
  contact: {
    email: string
    emailHref: string
    gmailComposeHref: string
    linkedinUrl: string
    githubUrl: string
    githubHandle: string
    location: string
  }
  about: {
    leadStatementPrefix: string
    leadStatementHighlight1: string
    leadStatementMid: string
    leadStatementHighlight2: string
    paragraphs: string[]
    focusAreaTitle: string
    focusAreaDescription: string
    highlights: Array<{
      value: string
      label: string
    }>
  }
}

export const PROFILE: ProfileData = {
  name: 'Vadla Sumanjali',
  wordmark: 'SUMANJALI',
  initials: 'VS',
  role: 'Java Full Stack Developer',
  degreeLine: 'B.Tech Computer Science and Engineering — 2027',
  heroHeadlineLine1: 'I TURN IDEAS INTO',
  heroHeadlineLine2: 'WORKING SOFTWARE.',
  heroDescription:
    'Java Full Stack Developer focused on building backend services, responsive applications, and AI-powered systems using Java, Spring Boot, React, and modern AI integrations.',
  avatarUrl: '/profile.jpg',
  avatarAlt: 'Portrait of Vadla Sumanjali',
  resumeUrl: '/Vadla_Sumanjali_Resume.pdf',
  education: {
    degree: 'B.Tech — Computer Science and Engineering',
    institution: 'Sri Indu Institute of Engineering and Technology',
    location: 'Hyderabad, Telangana',
    expectedGraduation: '2027',
  },
  contact: {
    email: 'sumanjali8324@gmail.com',
    emailHref: 'mailto:sumanjali8324@gmail.com',
    gmailComposeHref: 'https://mail.google.com/mail/?view=cm&fs=1&to=sumanjali8324@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/vadla-sumanjali-75453a2b6/',
    githubUrl: 'https://github.com/VadlaSumanjali',
    githubHandle: '@VadlaSumanjali',
    location: 'Hyderabad, Telangana · Open to Software Developer Roles',
  },
  about: {
    leadStatementPrefix: "I'm a Computer Science student who enjoys ",
    leadStatementHighlight1: 'building practical software.',
    leadStatementMid: '',
    leadStatementHighlight2: '',
    paragraphs: [
      "I'm Vadla Sumanjali, a B.Tech CSE student graduating in 2027, focused on Java full-stack development and applied AI.",
      'I work with Java, Spring Boot, React, SQL, and Python to build applications, develop REST APIs, integrate databases, and experiment with AI-powered solutions.',
    ],
    focusAreaTitle: 'Java Full Stack Development',
    focusAreaDescription:
      'Build practical applications using Java, Spring Boot, React, databases, and API integrations.',
    highlights: [
      { value: '2027', label: 'B.TECH CSE GRADUATION' },
      { value: 'Java', label: 'FULL-STACK FOCUS' },
    ],
  },
}
