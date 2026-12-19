export interface ProjectArchitecture {
  pattern: string;
  pipeline: string[];
  securityHighlights: string[];
  keyEndpoints: { method: 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'WS'; path: string; note: string }[];
  deployment: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  tier: 'flagship' | 'secondary';
  category: 'Full Stack' | 'Backend' | 'Frontend' | 'AI';
  period: string;
  visualType: 'archlive' | 'geojson' | 'ledger' | 'audio' | 'minimal';
  metrics: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  architecture?: ProjectArchitecture;
}

export interface SkillItem {
  name: string;
  short: string;
  category: 'AI / LLM' | 'Frontend' | 'Backend' | 'Databases' | 'Languages' | 'Tools & Cloud';
  accent: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  affiliation: string;
  period: string;
  stack: string[];
  highlights: string[];
  githubUrl: string;
  proofUrl: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  scorePercent: number;
  accent: string;
  focus: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  imagePath: string;
  category: 'Engineering' | 'Frontend' | 'AI & DSA' | 'Career';
  accent: string;
  summary: string;
  skills: string[];
}

export const PROFILE = {
  name: 'Komala L',
  displayBrand: 'K',
  role: 'Full Stack & Agentic AI Engineer',
  subRole: 'Backend-Focused Full-Stack & AI Engineer',
  location: 'Bengaluru, Karnataka, India',
  email: 'lk0106687@gmail.com',
  github: 'https://github.com/Komala-L',
  githubAllRepos: 'https://github.com/Komala-L?tab=repositories',
  // Keep whichever URL actually opens your live LinkedIn profile:
  linkedin: 'https://www.linkedin.com/in/komala-l-dev',
  resumePath: '/Komala_L_Resume.pdf',
  portraitPath: '/portrait.jpg',
  heroTagline:
    'I engineer real-time AI studios, scalable Node.js & FastAPI backends, MongoDB GeoJSON discovery engines, and ACID-safe financial systems.',
  aboutParagraphs: [
    'I am a backend-focused Full Stack & AI Developer who cares deeply about what happens under the hood—from FastAPI and Express MVC/Service Layer boundaries to PostgreSQL (pgvector) retrieval, MongoDB spatial indexing, and transactional integrity.',
    'Across flagship builds like ArchLive AI, Nexora, and Aegis Banking Backend, I focus on shipping reliable, production-ready code backed by Gemini Live & Groq fallback routing, Pydantic v2 & Zod validation, HTTP-only JWT rotation, Socket.IO real-time messaging, 138 passing pytest tests, and Docker deployments.',
    'Alongside building full-stack and agentic AI applications, I practice algorithmic problem-solving daily in C++ (DSA) and document architecture flows so every system I build is easy to reason about, test, and scale.',
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'archlive',
    title: 'ArchLive AI — System Design Studio',
    tagline: 'Voice-Driven Real-Time Architecture Studio & Chaos Simulator',
    summary:
      'Interactive system design studio where spoken or typed commands edit live architecture diagrams via Gemini Live API over WebSockets with automatic Groq text fallback. Features traffic load simulation, chaos outage testing with AI Auto-Heal, a timed mock-interview rubric grader, PostgreSQL (pgvector) pattern retrieval, and PNG/Mermaid/Markdown ADR exports.',
    tier: 'flagship',
    category: 'AI',
    period: 'Nov 2026 – Dec 2026',
    visualType: 'archlive',
    metrics: ['138 Pytest Pass', 'Gemini Live + Groq', 'pgvector RAG'],
    tech: ['React.js', 'TypeScript', 'FastAPI', 'PostgreSQL (pgvector)', 'Gemini Live API', 'Groq', 'Docker', 'Pytest'],
    githubUrl: 'https://github.com/Komala-L/archlive-ai',
    liveUrl: 'https://archlive-ai.vercel.app/',
    architecture: {
      pattern: 'React + TypeScript Canvas · FastAPI Async Backend · Dual-Model AI Gateway',
      pipeline: [
        'Voice / Text Command',
        'WebSocket / FastAPI + Pydantic v2',
        'Gemini Live · Groq Fallback',
        'Neon PostgreSQL (pgvector)',
        'Traffic Sim / Chaos Auto-Heal',
      ],
      securityHighlights: [
        'Strict Pydantic v2 (backend) & Zod (frontend) schema validation across every diagram mutation payload',
        'Automatic Groq fallback path ensures uninterrupted text-based diagram editing when Gemini text limits trigger',
        'Verified with 138 passing pytest tests and an automated LLM evaluation pipeline before deployment',
        'Containerized FastAPI backend deployed on Render paired with Vercel frontend and Neon pgvector storage',
      ],
      keyEndpoints: [
        { method: 'WS', path: '/ws/live', note: 'Bi-directional Gemini Live voice-to-diagram stream' },
        { method: 'POST', path: '/api/architecture/edit', note: 'Validated AI diagram edit with Groq fallback' },
        { method: 'POST', path: '/api/simulation/chaos', note: 'Traffic load, outage injection & AI Auto-Heal' },
        { method: 'POST', path: '/api/interview/grade', note: 'Timed mock-interview rubric evaluation' },
      ],
      deployment: 'Frontend on Vercel · Dockerized FastAPI on Render · Neon PostgreSQL (pgvector)',
    },
  },
  {
    id: 'nexora',
    title: 'Nexora — AI-Powered People Discovery',
    tagline: 'Spatial Discovery, Semantic Matching & Real-Time Messaging Platform',
    summary:
      'Full-stack AI people discovery platform spanning 30+ versioned REST APIs. Combines MongoDB GeoJSON 2dsphere proximity search, embedding-based semantic matching, natural-language people search (Orbit AI Concierge), real-time Socket.IO messaging with online presence and read receipts, Gemini multimodal screenshot moderation for admins, and a 1-Click Demo Sandbox.',
    tier: 'flagship',
    category: 'Full Stack',
    period: 'Jul 2026 – Nov 2026',
    visualType: 'geojson',
    metrics: ['30+ REST APIs', 'Semantic + GeoJSON', '1-Click Demo'],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB (GeoJSON)', 'Socket.IO', 'Gemini API', 'Docker Compose'],
    githubUrl: 'https://github.com/Komala-L/nexora',
    liveUrl: 'https://nexora-delta-ochre.vercel.app/',
    architecture: {
      pattern: 'MVC + Dedicated Service Layer + Socket.IO Gateway + Gemini AI Services',
      pipeline: [
        'React + Tailwind Client',
        'Auth, RBAC & Zod Middleware',
        'Express Controllers & Services',
        'MongoDB 2dsphere + Embeddings',
        'Socket.IO / Gemini Moderation',
      ],
      securityHighlights: [
        '15-min JWT access tokens + 7-day rotating refresh tokens in HTTP-only SameSite=Strict cookies with strict CORS',
        'Gemini multimodal screenshot moderation pipeline for admin review workflows alongside RBAC enforcement',
        'Server-enforced conversation participant authorization with real-time online presence and read receipts',
        'No-signup 1-Click Demo Sandbox plus multi-container Docker Compose orchestration for local & cloud parity',
      ],
      keyEndpoints: [
        { method: 'GET', path: '/api/v1/users/nearby', note: 'Indexed $nearSphere geospatial + semantic discovery' },
        { method: 'POST', path: '/api/v1/ai/search', note: 'Natural-language people search & Orbit AI Concierge' },
        { method: 'POST', path: '/api/v1/auth/refresh-token', note: 'HTTP-only refresh-token rotation' },
        { method: 'GET', path: '/api/v1/messages/:conversationId', note: 'Cursor-paginated Socket.IO chat history' },
      ],
      deployment: 'Frontend on Vercel · Backend on Render · MongoDB Atlas · Docker Compose',
    },
  },
  {
    id: 'aegis',
    title: 'Aegis Banking Backend',
    tagline: 'ACID-Compliant Double-Entry Financial Engine',
    summary:
      'Production-oriented banking backend engineered with MVC + Service Layer modularity. Enforces atomic money transfers via MongoDB Sessions, immutable double-entry ledger entries, idempotency keys, JWT token blacklisting, RBAC (User & System accounts), and Nodemailer Gmail OAuth2 alerts.',
    tier: 'flagship',
    category: 'Backend',
    period: 'Jun 2026 – Jul 2026',
    visualType: 'ledger',
    metrics: ['ACID Transactions', 'Double-Entry Ledger', 'Idempotent APIs'],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT + RBAC', 'Bcrypt', 'Nodemailer', 'Winston'],
    githubUrl: 'https://github.com/Komala-L/aegis-banking-backend',
    architecture: {
      pattern: 'MVC + Isolated Transaction & Ledger Service Layer',
      pipeline: [
        'RBAC & Token Blacklist Guard',
        'Idempotency & Validation',
        'MongoDB ACID Session',
        'Immutable Double-Entry Ledger',
        'Winston + OAuth2 Email Alert',
      ],
      securityHighlights: [
        'MongoDB multi-document sessions guarantee atomic debit/credit commits or full rollback',
        'Immutable ledger entries compute real-time balances without mutable balance drift',
        'Dedicated System Account middleware + JWT blacklist schema for hard session revocation',
        'Masked account numbers in API responses & full Postman test suite included',
      ],
      keyEndpoints: [
        { method: 'POST', path: '/api/auth/logout', note: 'Revokes & blacklists active JWT' },
        { method: 'GET', path: '/api/accounts/balance/:accountId', note: 'Real-time ledger-derived balance' },
        { method: 'POST', path: '/api/transactions', note: 'Atomic idempotent account transfer' },
        { method: 'POST', path: '/api/transactions/system/initial-funds', note: 'System-role credit workflow' },
      ],
      deployment: 'Node.js + Express REST Engine · MongoDB Replica Set Sessions · Postman Collection Verified',
    },
  },
  {
    id: 'soundify',
    title: 'Soundify',
    tagline: 'Full-Stack Music Streaming & Artist Studio App',
    summary:
      'Spotify-inspired full-stack music platform combining a React Context UI with an Express 5 + MongoDB backend. Features separate User and Artist RBAC roles, an Artist dashboard for track/album uploads, Multer stream handling, and ImageKit cloud audio delivery.',
    tier: 'secondary',
    category: 'Full Stack',
    period: '2026',
    visualType: 'audio',
    metrics: ['Express 5 API', 'User & Artist RBAC', 'ImageKit Cloud'],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT Cookies', 'Multer', 'ImageKit'],
    githubUrl: 'https://github.com/Komala-L/soundify',
    architecture: {
      pattern: 'React Context Client + Express 5 MVC & Storage Service',
      pipeline: [
        'React Auth & Music Context',
        'Cookie JWT + Role Guard',
        'Multer Upload Stream',
        'ImageKit Cloud CDN',
        'MongoDB Track & Album Models',
      ],
      securityHighlights: [
        'Strict User vs. Artist role-based middleware separating listening from studio uploads',
        'bcryptjs password hashing + cookie-based JWT sessions',
        'Decoupled storage.service.js isolating ImageKit cloud uploads from controllers',
      ],
      keyEndpoints: [
        { method: 'POST', path: '/api/music/upload', note: 'Artist-only Multer → ImageKit upload' },
        { method: 'POST', path: '/api/music/album', note: 'Create curated artist album' },
        { method: 'GET', path: '/api/music/albums/:albumId', note: 'Fetch album & populated tracks' },
      ],
      deployment: 'Vite React Frontend + Express 5 Backend · MongoDB + ImageKit Cloud Storage',
    },
  },
  {
    id: 'foodyzone',
    title: 'FoodyZone',
    tagline: 'Full-Stack Menu Search & Category Filter App',
    summary:
      'Responsive food browsing platform pairing a React + Vite + Styled Components client with a Node.js & Express API supporting instant search and meal category filtering.',
    tier: 'secondary',
    category: 'Full Stack',
    period: '2025',
    visualType: 'minimal',
    metrics: ['REST Data Feed', 'Live Filtering'],
    tech: ['React.js', 'Node.js', 'Express.js', 'Styled Components', 'Vite'],
    githubUrl: 'https://github.com/Komala-L/react-foodyzone',
  },
  {
    id: 'firebase-contacts',
    title: 'Firebase Contact Manager',
    tagline: 'Real-Time Firestore CRUD & Schema Validation',
    summary:
      'Real-time contact directory synced with Firebase Firestore, featuring Formik + Yup form validation, instant search filtering, modal workflows, and React Toastify feedback.',
    tier: 'secondary',
    category: 'Full Stack',
    period: '2025',
    visualType: 'minimal',
    metrics: ['Firestore Sync', 'Formik + Yup'],
    tech: ['React.js', 'Firebase', 'Tailwind CSS', 'Formik', 'Yup'],
    githubUrl: 'https://github.com/Komala-L/react-firebase-contact-app',
  },
  {
    id: 'ai-chatbot',
    title: 'Python OpenAI Conversational Bot',
    tagline: 'CLI Conversational Backend with OpenAI REST API',
    summary:
      'Python-based conversational assistant built during the EduNet Foundation (Microsoft Initiative) AI internship, integrating OpenAI endpoints with structured prompt scaffolding and fallback boundaries.',
    tier: 'secondary',
    category: 'AI',
    period: 'May 2025',
    visualType: 'minimal',
    metrics: ['OpenAI API', 'Prompt Scaffolding'],
    tech: ['Python', 'OpenAI API', 'REST Endpoints'],
    githubUrl: 'https://github.com/Komala-L/AI-ChatBot-using-Python-and-OpenAI',
  },
  {
    id: 'toogoodco',
    title: 'Too Good Co — Interactive Clone',
    tagline: 'Editorial Motion & Custom Cursor Craft',
    summary:
      'High-craft responsive recreation focusing on expressive typography (Futura), custom interactive cursors, interactive video overlays, and fluid hover choreography.',
    tier: 'secondary',
    category: 'Frontend',
    period: '2025',
    visualType: 'minimal',
    metrics: ['Custom Cursor', 'Fluid Motion'],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/Komala-L/Too-Good-Co-Frontend-Clone',
  },
  {
    id: 'dice-game',
    title: 'React Dice Game',
    tagline: 'Stateful Interactive Scoring Engine',
    summary:
      'Component-driven game built with React Hooks and Styled Components showcasing strict state transitions, input validation guards, live score calculation, and reset workflows.',
    tier: 'secondary',
    category: 'Frontend',
    period: '2025',
    visualType: 'minimal',
    metrics: ['React Hooks', 'Styled Components'],
    tech: ['React.js', 'JavaScript', 'Styled Components', 'Vite'],
    githubUrl: 'https://github.com/Komala-L/react-dice-game',
  },
  {
    id: 'currency-converter',
    title: 'Live Currency Converter',
    tagline: 'Async Multi-Currency Exchange Rate Utility',
    summary:
      'Lightweight converter integrating live Currency Exchange and Country Flags APIs with async/await Fetch handling, instant swap logic, and responsive DOM updates.',
    tier: 'secondary',
    category: 'Frontend',
    period: '2025',
    visualType: 'minimal',
    metrics: ['Async Fetch API', 'Live FX Rates'],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'REST APIs'],
    githubUrl: 'https://github.com/Komala-L/Currency-Converter',
  },
];

export const SKILLS: SkillItem[] = [
  // Frontend
  { name: 'HTML5', short: 'H5', category: 'Frontend', accent: '#f97316' },
  { name: 'CSS3', short: 'C3', category: 'Frontend', accent: '#3b82f6' },
  { name: 'JavaScript', short: 'JS', category: 'Frontend', accent: '#eab308' },
  { name: 'TypeScript', short: 'TS', category: 'Frontend', accent: '#3178c6' },
  { name: 'React.js', short: 'Re', category: 'Frontend', accent: '#38bdf8' },
  { name: 'Tailwind CSS', short: 'TW', category: 'Frontend', accent: '#22d3ee' },

  // Backend
  { name: 'FastAPI', short: 'FA', category: 'Backend', accent: '#10b981' },
  { name: 'Node.js', short: 'Nd', category: 'Backend', accent: '#22c55e' },
  { name: 'Express.js', short: 'Ex', category: 'Backend', accent: '#a78bfa' },
  { name: 'REST APIs', short: 'API', category: 'Backend', accent: '#8b5cf6' },
  { name: 'Socket.IO', short: 'IO', category: 'Backend', accent: '#c084fc' },
  { name: 'JWT & RBAC', short: 'JWT', category: 'Backend', accent: '#ec4899' },
  { name: 'Pydantic v2', short: 'Pd', category: 'Backend', accent: '#f43f5e' },
  { name: 'Zod', short: 'Zd', category: 'Backend', accent: '#6366f1' },

  // Databases
  { name: 'PostgreSQL', short: 'PG', category: 'Databases', accent: '#60a5fa' },
  { name: 'MongoDB', short: 'Mg', category: 'Databases', accent: '#10b981' },
  { name: 'Mongoose', short: 'Ms', category: 'Databases', accent: '#ef4444' },
  { name: 'SQL', short: 'SQL', category: 'Databases', accent: '#0ea5e9' },

  // AI / LLM
  { name: 'Gemini Live API', short: 'Gm', category: 'AI / LLM', accent: '#6366f1' },
  { name: 'OpenAI & Groq', short: 'AI', category: 'AI / LLM', accent: '#22d3ee' },
  { name: 'RAG & pgvector', short: 'RG', category: 'AI / LLM', accent: '#a855f7' },
  { name: 'Agentic Workflows', short: 'Ag', category: 'AI / LLM', accent: '#ec4899' },
  
  // Languages
  { name: 'Python', short: 'Py', category: 'Languages', accent: '#facc15' },
  { name: 'C++ (DSA)', short: 'C++', category: 'Languages', accent: '#3b82f6' },
  { name: 'Java', short: 'Jv', category: 'Languages', accent: '#f97316' },
  { name: 'C', short: 'C', category: 'Languages', accent: '#64748b' },

  // Tools & Cloud
  { name: 'Docker', short: 'Dk', category: 'Tools & Cloud', accent: '#0ea5e9' },
  { name: 'Pytest', short: 'Pt', category: 'Tools & Cloud', accent: '#38bdf8' },
  { name: 'Git & GitHub', short: 'Git', category: 'Tools & Cloud', accent: '#f43f5e' },
  { name: 'Vercel', short: 'Vc', category: 'Tools & Cloud', accent: '#a855f7' },
  { name: 'Render', short: 'Rn', category: 'Tools & Cloud', accent: '#14b8a6' },
  { name: 'Cloudinary', short: 'Cl', category: 'Tools & Cloud', accent: '#6366f1' },
  { name: 'ImageKit', short: 'IK', category: 'Tools & Cloud', accent: '#2563eb' },
  { name: 'Postman', short: 'Pm', category: 'Tools & Cloud', accent: '#fb923c' },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'oasis',
    role: 'Web Development Intern',
    company: 'Oasis Infobyte',
    affiliation: 'AICTE Affiliated',
    period: 'Aug 2025 – Sep 2025',
    stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Git', 'GitHub'],
    highlights: [
      'Built three front-end projects: a responsive landing page, a personal portfolio website, and a temperature converter (Celsius/Fahrenheit/Kelvin) with input validation.',
      'Managed all project source code on GitHub with clean repositories and documented READMEs.',
    ],
    githubUrl: 'https://github.com/Komala-L/OIBSIP',
    proofUrl: 'https://drive.google.com/drive/folders/1o4Vbxl5i1_Ys0OmjZ26bn0DbdgDhq_EO',
  },
  {
    id: 'edunet',
    role: 'Foundations of AI Intern',
    company: 'EduNet Foundation',
    affiliation: 'Microsoft Initiative',
    period: 'Apr 2025 – May 2025',
    stack: ['Python', 'OpenAI API', 'CLI'],
    highlights: [
      'Built a Python command-line chatbot using the OpenAI API with structured prompts and clean error handling.',
    ],
    githubUrl: 'https://github.com/Komala-L/AI-ChatBot-using-Python-and-OpenAI',
    proofUrl: 'https://drive.google.com/drive/folders/1F-TJsMzi-Btpv5MfoD9K9pV7lKx-Ddky',
  },
];

export const EXPERIENCE_STATS = [
  { value: '138', label: 'Pytest Tests Passing' },
  { value: '30+', label: 'Versioned REST APIs' },
  { value: 'ACID', label: 'Transaction-Safe Ledger' },
  { value: '2', label: 'Tech Internships' },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'B.M.S. College for Women',
    location: 'Bengaluru, Karnataka',
    period: 'Aug 2024 – Jul 2027',
    scoreLabel: 'CGPA',
    scoreValue: '8.25 / 10',
    scorePercent: 82.5,
    accent: '#8b5cf6',
    focus: 'Data Structures & Algorithms (C++), DBMS, Operating Systems, Computer Networks, OOP, and Full-Stack Software Engineering.',
  },
  {
    id: 'puc',
    degree: 'Pre-University Course (PUC — Science, PCMC)',
    institution: 'P.E.S. Pre-University College',
    location: 'Bengaluru, Karnataka',
    period: 'Jul 2022 – Apr 2024',
    scoreLabel: 'Percentage',
    scoreValue: '79%',
    scorePercent: 79,
    accent: '#38bdf8',
    focus: 'Physics, Chemistry, Mathematics, and Computer Science — building core analytical, mathematical, and programming foundations.',
  },
  {
    id: 'sslc',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Excellent English High School',
    location: 'Bengaluru, Karnataka',
    period: 'Jun 2010 – Apr 2022',
    scoreLabel: 'Percentage',
    scoreValue: '80%',
    scorePercent: 80,
    accent: '#10b981',
    focus: 'Completed secondary education with distinction across Mathematics, General Science, and English.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'oracle-oci-ai',
    title: 'OCI Certified AI Foundations Associate',
    issuer: 'Oracle University',
    date: '16 Dec 2026',
    credentialId: '103592247OCI26AICFA',
    verifyUrl:
      'https://catalog-education.oracle.com/ords/certview/sharebadge?id=fc3d0664a73cc35f0b9151ead5c4ef280210f4e49ceafb9cbeec1b887da3feb2',
    imagePath: '/certificates/oracle-ai-foundations.jpg',
    category: 'AI & DSA',
    accent: '#f97316',
    summary:
      'Oracle University certification (Exam 1Z0-1122-26, valid through Dec 2028) validating AI, Machine Learning, Deep Learning, Generative AI, LLMs, and OCI AI services.',
    skills: ['Generative AI', 'LLMs', 'Machine Learning', 'Oracle Cloud (OCI)'],
  },
  {
    id: 'hr-swe',
    title: 'Software Engineer Certificate',
    issuer: 'HackerRank',
    date: '18 Jul 2026',
    credentialId: '86B82CB89339',
    verifyUrl: 'https://www.hackerrank.com/certificates/86b82cb89339',
    imagePath: '/certificates/hackerrank-swe.jpg',
    category: 'Engineering',
    accent: '#10b981',
    summary: 'Passed the standardized HackerRank Software Engineer role certification covering problem solving, SQL, and REST engineering.',
    skills: ['Problem Solving', 'SQL', 'REST APIs', 'Algorithms'],
  },
  {
    id: 'hr-react',
    title: 'Frontend Developer (React)',
    issuer: 'HackerRank',
    date: '18 Jul 2026',
    credentialId: '93035A42A229',
    verifyUrl: 'https://www.hackerrank.com/certificates/93035a42a229',
    imagePath: '/certificates/hackerrank-react.jpg',
    category: 'Frontend',
    accent: '#38bdf8',
    summary: 'Role certification validating React component architecture, hooks, state management, JavaScript, and CSS fundamentals.',
    skills: ['React.js', 'JavaScript', 'CSS', 'Component State'],
  },
  {
    id: 'gdsc-dsa',
    title: 'C++ & Data Structures and Algorithms Bootcamp',
    issuer: 'Google Developer Student Clubs · DevTown',
    date: 'May 2024',
    credentialId: 'kADYQ',
    verifyUrl: 'https://cert.devtown.in/verify/kADYQ',
    imagePath: '/certificates/gds-devtown-dsa.png',
    category: 'AI & DSA',
    accent: '#3b82f6',
    summary: 'Completed 7-day intensive bootcamp certified by GDSC (GIET University) & DevTown focused on C++ and core DSA problem patterns.',
    skills: ['C++', 'Data Structures', 'Algorithms'],
  },
  {
    id: 'intopz-ai',
    title: 'Generative AI Mastermind',
    issuer: 'INTOPZ',
    date: '22 Jul 2026',
    credentialId: 'INTOPZ-GAI-26-08 · U18BP24S0310',
    imagePath: '/certificates/intopz-genai.jpg',
    category: 'AI & DSA',
    accent: '#8b5cf6',
    summary: '3-day hands-on workshop covering generative AI workflows, prompt engineering, automation pipelines, and AI-assisted development.',
    skills: ['Generative AI', 'Prompt Engineering', 'AI Workflows'],
  },
  {
    id: 'letsupgrade-react',
    title: 'React.js Bootcamp',
    issuer: 'LetsUpgrade · NSDC · GDG MAD',
    date: '11 Apr 2025',
    credentialId: 'LUERJSAPR125587',
    verifyUrl: 'https://www.letsupgrade.in/verify',
    imagePath: '/certificates/letsupgrade-react.jpg',
    category: 'Frontend',
    accent: '#f97316',
    summary: 'Completed intensive 3-day React.js bootcamp conducted in collaboration with NSDC, ITM Edutech, and GDG MAD.',
    skills: ['React.js', 'Hooks', 'Frontend UI'],
  },
  {
    id: 'naukri-aincat',
    title: 'AINCAT 2026 — All India Career Aptitude Test',
    issuer: 'Naukri Campus',
    date: '01 Jun 2026',
    credentialId: '6a1d9359e34d6b76d03b4749',
    imagePath: '/certificates/naukri-aincat.jpg',
    category: 'Career',
    accent: '#ec4899',
    summary: 'Participated in Naukri Campus nationwide engineering and career aptitude benchmark (AINCAT 2026).',
    skills: ['Aptitude', 'Logical Reasoning', 'Problem Solving'],
  },
  {
    id: 'iip-placement',
    title: 'Placement Preparation Programme',
    issuer: 'Indian Institute of Placement · eDC IIT Delhi',
    date: '09 Jul 2026',
    credentialId: '3244820',
    imagePath: '/certificates/iip-placement.jpg',
    category: 'Career',
    accent: '#eab308',
    summary: 'Completed technical interview readiness and hiring strategy training presented by eDC IIT Delhi & Indian Institute of Placement.',
    skills: ['Interview Prep', 'Technical Strategy'],
  },
  {
    id: 'unibuddy-python',
    title: 'Python Summer Camp & Project',
    issuer: 'Unibuddy Edutech',
    date: 'Mar 2023',
    credentialId: 'UNI/132023/195',
    imagePath: '/certificates/unibuddy-python.jpg',
    category: 'Engineering',
    accent: '#f59e0b',
    summary: 'Completed 5-day hands-on Python programming camp and delivered an end-to-end mini project.',
    skills: ['Python', 'Core Programming'],
  },
  {
    id: 'bmscw-english',
    title: 'Communicate, Create & Connect (State Level SDP)',
    issuer: 'B.M.S. College for Women · Dept. of English',
    date: '14 Feb 2026',
    imagePath: '/certificates/bmscw-english.jpg',
    category: 'Career',
    accent: '#06b6d4',
    summary: 'Two-day state-level student development programme strengthening professional and technical communication skills.',
    skills: ['Technical Communication', 'Presentation'],
  },
];