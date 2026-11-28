export type SkillGroup = 'Frontend' | 'Backend' | 'Cloud & Tools';

export interface SkillItem {
  name: string;
  group: SkillGroup;
  note?: string;
}

export type ProjectCategory = 'client' | 'academic' | 'personal';

export type ProjectStatusBadge =
  | 'Live demo'
  | 'Case study'
  | 'Client project (private)'
  | 'Source on GitHub';

export interface ProjectCaseStudy {
  problem: string;
  whatIBuilt: string;
  stack: string[];
  result: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  windowFile: string;
  category: ProjectCategory;
  statusBadge: ProjectStatusBadge;
  description: string;
  tech: string[];
  screenshot: string | null;
  screenshotAlt?: string;
  liveUrl?: string;
  repoUrl?: string;
  caseStudy: ProjectCaseStudy;
}

export interface TimelineEntry {
  id: string;
  kind: 'experience' | 'education';
  title: string;
  organization: string;
  period: string;
  summary: string;
  link?: string;
}

export interface CertificateEntry {
  id: string;
  title: string;
  issuer: string;
  note: string;
  verificationUrl?: string;
}

export const PROFILE = {
  fullName: 'Yunn Thu Thu',
  nickname: 'Bebee',
  headlineRole: 'React & TypeScript Developer',
  secondaryRole: 'Laravel & PHP Builder · Founder of Arbitra',
  location: 'Yangon, Myanmar',
  englishLevel: 'C1 English (EF SET)',
  availability: 'Open to remote, English-speaking developer roles',
  aiInterest: 'Interested in building practical applications with AI tools',
  email: 'yunn.beebee@gmail.com',
  githubUrl: 'https://github.com/yunn-bebee',
  linkedinUrl: 'https://www.linkedin.com/in/yunn-thu-thu-1b6bba256',
  arbitraUrl: 'https://arbitra.asia',
  cvPath: '/assets/aistudio/Yunn_Thu_Thu_CV_30990831.pdf',
  // Replace [ADD_FORMSPREE_ID] with your real Formspree form ID before deploying
  formspreeEndpoint: 'https://formspree.io/f/[ADD_FORMSPREE_ID]',
} as const;

export const ABOUT_CONFIG_JSON = {
  developer: 'Yunn Thu Thu',
  nickname: 'Bebee',
  location: 'Yangon, Myanmar',
  studio: 'Arbitra (arbitra.asia)',
  education: [
    'MSc Computer Science, University of Wolverhampton (Expected Sept 2027)',
    'BSc (Hons) Computing, University of Greenwich (First Class, 2025)',
  ],
  english: 'C1 (EF SET)',
  focus: ['React', 'TypeScript', 'Laravel', 'PHP', 'AI-powered web apps'],
  seeking: 'Remote, English-speaking developer roles',
};

export const SKILLS: SkillItem[] = [
  // Frontend
  { name: 'React', group: 'Frontend' },
  { name: 'TypeScript', group: 'Frontend' },
  { name: 'JavaScript', group: 'Frontend' },
  { name: 'Tailwind CSS', group: 'Frontend' },
  { name: 'HTML / CSS', group: 'Frontend' },

  // Backend
  { name: 'Laravel', group: 'Backend' },
  { name: 'PHP', group: 'Backend' },
  { name: 'Python', group: 'Backend' },
  { name: 'C#', group: 'Backend' },
  { name: 'SQL', group: 'Backend' },

  // Cloud & Tools
  { name: 'Firebase', group: 'Cloud & Tools' },
  { name: 'Kotlin', group: 'Cloud & Tools' },
  { name: 'AWS', group: 'Cloud & Tools', note: 'university coursework' },
  { name: 'Git / GitHub', group: 'Cloud & Tools' },
  { name: 'Vercel', group: 'Cloud & Tools' },
  { name: 'Figma', group: 'Cloud & Tools' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'church-library',
    title: 'Church Library Management System',
    windowFile: 'church-library.tsx',
    category: 'client',
    statusBadge: 'Client project (private)',
    description:
      'Client web application built with React and TypeScript that processes structured Excel data and works as an offline-friendly PWA.',
    tech: ['React', 'TypeScript', 'Excel Data', 'PWA'],
    screenshot: '/assets/aistudio/image_887c14f1.png',
    screenshotAlt:
      'Church Library Management System dashboard showing catalog counts, availability lookup, and language charts',
    caseStudy: {
      problem:
        'A local client needed a dependable library management tool capable of reading their existing spreadsheet data and remaining usable without constant connectivity.',
      whatIBuilt:
        'Developed a React and TypeScript progressive web application that parses structured Excel data client-side for practical catalog browsing and library tracking.',
      stack: ['React', 'TypeScript', 'Client-side Excel Parsing', 'PWA'],
      result:
        'Delivered via Arbitra and currently in active, real-world use by the client.',
    },
  },
  {
    id: 'libiverse',
    title: 'Libiverse',
    windowFile: 'libiverse.app',
    category: 'academic',
    statusBadge: 'Case study',
    description:
      'Community platform featuring forums, blogs, and discussion threads, backed by a modular Laravel API and a React frontend.',
    tech: ['React', 'Laravel', 'PHP', 'SQL'],
    screenshot: '/assets/aistudio/Screenshot__192__10b46aa6.png',
    screenshotAlt:
      'Libiverse community platform header and reading journey callout screen',
    caseStudy: {
      problem:
        'Readers and community library members needed a unified platform combining library tracking with structured discussions through forums, blogs, and threads.',
      whatIBuilt:
        'Engineered a Laravel API following a modular architecture alongside a React frontend supporting community threads, blogs, forums, and library workflows.',
      stack: ['React', 'Laravel', 'PHP', 'SQL', 'Modular API'],
      result:
        'Completed as my BSc (Hons) Computing project for the University of Greenwich (KMD College).',
    },
  },
  {
    id: 'moonvale-magazine',
    title: 'Moonvale Art University Magazine',
    windowFile: 'moonvale-magazine.tsx',
    category: 'academic',
    statusBadge: 'Case study',
    description:
      'Frontend platform built with React, TypeScript, and Tailwind CSS for student article and artwork submissions and peer voting.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    screenshot: '/images/moonvale.webp',
    screenshotAlt:
      'Moonvale Art University Magazine contribution portal and analytics view',
    caseStudy: {
      problem:
        'A university magazine initiative needed a clear web interface where students could submit articles and artwork and participate in student voting.',
      whatIBuilt:
        'Built the responsive frontend in React, TypeScript, and Tailwind CSS covering article and artwork submission views, contribution browsing, and voting flows.',
      stack: ['React', 'TypeScript', 'Tailwind CSS'],
      result:
        'Delivered a structured publication and contribution UI designed for student contributors and editorial reviewers.',
    },
  },
  {
    id: 'bezie-os',
    title: 'Bezie OS',
    windowFile: 'bezie-os.exe',
    category: 'academic',
    statusBadge: 'Case study',
    description:
      'Retro Windows 98-style children’s educational game built with JavaScript, CSS, and Tailwind CSS.',
    tech: ['JavaScript', 'CSS', 'Tailwind CSS'],
    screenshot: '/images/bezie-os.webp',
    screenshotAlt:
      'Bezie OS retro Windows 98 styled educational game screen with pixel clouds',
    caseStudy: {
      problem:
        'Make early educational activities feel playful and memorable for children rather than presenting standard textbook-style web pages.',
      whatIBuilt:
        'Designed and implemented a nostalgic Windows 98-inspired desktop experience using JavaScript, CSS, and Tailwind CSS with themed windows and interactive game views.',
      stack: ['JavaScript', 'CSS', 'Tailwind CSS'],
      result:
        'Combined retro desktop aesthetics with responsive modern layout techniques for an accessible browser-based learning game.',
    },
  },
  {
    id: 'ramadan-eid-trackers',
    title: 'Ramadan & Eid Wish Trackers',
    windowFile: 'ramadan-eid.tsx',
    category: 'personal',
    statusBadge: 'Case study',
    description:
      'Pair of React and TypeScript apps for daily Ramadan tracking and personalised Eid wishes shared via URL query parameters.',
    tech: ['React', 'TypeScript', 'Query Parameters'],
    screenshot: null,
    caseStudy: {
      problem:
        'Create lightweight, instantly shareable seasonal web apps that personalise greetings without requiring account sign-ups or a backend database.',
      whatIBuilt:
        'Built React and TypeScript interfaces that manage local tracking workflows and parse URL query parameters to render custom Eid wish views.',
      stack: ['React', 'TypeScript', 'URL Query Parameters'],
      result:
        'Enabled one-link sharing of personalised greetings directly through stateless query-parameter routing.',
    },
  },
  {
    id: 'clinic-patient-tracker',
    title: 'Clinic Service Patient Tracker',
    windowFile: 'clinic-tracker.xlsx',
    category: 'client',
    statusBadge: 'Client project (private)',
    description:
      'Excel automation system structured for tracking clinic service records, ultrasound requests, and daily patient lists.',
    tech: ['Excel Automation', 'Data Structuring'],
    screenshot: null,
    caseStudy: {
      problem:
        'Clinic staff needed a reliable, familiar spreadsheet workflow to record patient visits and track ultrasound service requests cleanly.',
      whatIBuilt:
        'Built an automated Excel workbook structure organizing medical service logs, ultrasound request tracking, and daily patient lists.',
      stack: ['Excel Automation', 'Data Structuring'],
      result:
        'Streamlined daily clinic administrative record-keeping using tools already integrated into staff routines.',
    },
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'wolverhampton-msc',
    kind: 'education',
    title: 'MSc Computer Science',
    organization: 'University of Wolverhampton',
    period: 'In progress · Expected Sept 2027',
    summary:
      'Postgraduate study in computer science, expanding systems, software engineering, and cloud computing foundations.',
  },
  {
    id: 'arbitra-studio',
    kind: 'experience',
    title: 'Founder & Lead Developer',
    organization: 'Arbitra',
    period: 'Ongoing',
    link: 'https://arbitra.asia',
    summary:
      'Lead a small software studio building websites and web applications, including a client library management system in active real-world use.',
  },
  {
    id: 'british-council-invigilator',
    kind: 'experience',
    title: 'Exams Marshal / Invigilator',
    organization: 'British Council Myanmar',
    period: 'May 2025 – Present',
    summary:
      'Manage examination logistics, candidate verification, and strict compliance procedures with accuracy and confidentiality.',
  },
  {
    id: 'greenwich-bsc',
    kind: 'education',
    title: 'BSc (Hons) Computing (First Class Honours)',
    organization: 'University of Greenwich (KMD College)',
    period: '2025',
    summary:
      'Graduated with First Class Honours. Developed strong foundations in software engineering, database design, and the Libiverse community platform.',
  },
  {
    id: 'british-council-volunteer',
    kind: 'experience',
    title: 'Library Volunteer',
    organization: 'British Council Myanmar',
    period: 'Nov 2024 – May 2025',
    summary:
      'Supported library visitors, maintained catalog records and shelving, updated library databases, and helped organize community events.',
  },
  {
    id: 'ncc-diploma',
    kind: 'education',
    title: 'Level 4 & 5 Diploma in Computing',
    organization: 'NCC Education (MST College)',
    period: '2022 – 2024',
    summary:
      'Studied programming fundamentals, responsive web design, and system modelling.',
  },
];

export const CERTIFICATES: CertificateEntry[] = [
  {
    id: 'freecodecamp-rwd',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    note: 'Semantic HTML, flexible grid systems, and mobile-first CSS architecture.',
  },
  {
    id: 'simbolo-uiux',
    title: 'UI/UX Design Certification',
    issuer: 'Simbolo',
    note: 'Wireframing, component alignment, visual hierarchy, and developer handoff.',
  },
  {
    id: 'scrimba-html-css',
    title: 'HTML & CSS Certificate',
    issuer: 'Scrimba',
    note: 'Interactive layout foundations, CSS custom properties, Flexbox, and Grid.',
  },
  {
    id: 'efset-c1',
    title: 'C1 English Proficiency',
    issuer: 'EF SET',
    note: 'Advanced professional reading, writing, and verbal communication.',
  },
];
