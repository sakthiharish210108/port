// ============================================================================
// SINGLE SOURCE OF TRUTH — Edit all personal info, links, experience, skills,
// projects, and certifications right here.
// PRIVACY NOTE: Keep real client names and personal phone numbers out of this
// file. Only demo numbers (9876500001, 9876500002) should appear if needed.
// ============================================================================

export const profileData = {
  shortName: 'Sakthiharish R',
  fullName: 'Sakthiharish Ravichandran',
  wordmark: 'SAKTHIHARISH',
  lastName: 'RAVICHANDRAN',
  brandMonogram: 'SR',
  degree: 'AI & Data Science',
  role: 'AI & Product Development Intern | Generative AI & Full-Stack Builder',
  professionalTags: [
    'AI & Data Science',
    'AI & Product Dev Intern',
    'Generative AI',
    'Full-Stack Builder',
  ],
  statusLabel: 'Open to AI & Full-Stack Roles',
  location: 'Tamil Nadu, India',
  tagline:
    'Building intelligent AI workflows, resilient REST architectures, native Android apps, and polished full-stack products designed for real operational use.',
  demoPhones: ['9876500001', '9876500002'],
  assets: {
    heroVideo: '/videos/standing-intro.mp4',
    skillsVideo: '/videos/chair-working.mp4',
    suitAdjustVideo: '/videos/suit-adjust.mp4',
    auraCareImage: '/auracare.png',
    dataPulseImage: '/datapulse.png',
    apexDriveArt: '/apex-drive/apex-drive-art.jpg',
    apexDriveIcon: '/apex-drive/icon-round.png',
    apexDriveApk: '/apex-drive/Apex-Drive.apk',
  },
  links: {
    email: 'sakthiharish210108@gmail.com',
    whatsappNumber: '916382724913',
    whatsappDisplay: '+91 6382724913',
    whatsappUrl:
      'https://wa.me/916382724913?text=Hi%20Sakthiharish%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.',
    linkedin:
      'https://www.linkedin.com/in/sakthiharish-r-a0049b392?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    github: 'https://github.com/sakthiharish210108',
  },
  resumeSummary: {
    headline: 'Sakthiharish Ravichandran',
    subheadline: 'AI & Product Development Intern · Generative AI & Full-Stack Builder',
    summary:
      'Hands-on builder focused on pairing generative AI (Gemini API, RAG, vector search, AI agents) with dependable full-stack engineering across React, Vite, Tailwind CSS, Laravel, Node.js, Express.js, MySQL, MongoDB, and native Android (Kotlin & Jetpack Compose).',
    highlights: [
      'Built AuraCare AI — a 4-portal Telemedicine & Clinic OS with live token queue, AI Symptom Triage, Gemini Pharmacy Assistant, and GST billing.',
      'Engineered DataPulse SQS — an autonomous two-partition priority-weighted ticketing engine with SLA breach sweeps and dead-letter escalations.',
      'Shipped a role-protected Enterprise Retail & Customer GST Billing Portal deployed live on Vercel (client identity kept private).',
      'Packaged Apex Drive — a native Android app built with Kotlin Coroutines, Jetpack Compose, and Material 3 (APK included for download).',
      'Completed 6 verified AI & database certifications (Dubai Future Foundation & MongoDB University), a RAMS AI internship (RAMS/INT/2026/05), and a 6-day IIIT Hyderabad iHub-Data workshop.',
    ],
  },
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'roles', label: 'Roles' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const experiences = [
  {
    id: 'iiit-workshop',
    indexLabel: '01',
    type: 'Hands-on Workshop',
    title: '6-Day Hands-on Workshop — Environmental & Water Data Analytics',
    organization:
      'Dept. of AI & DS, Panimalar Engineering College, Chennai × iHub-Data, IIIT Hyderabad',
    date: 'Dec 15 – 20, 2025',
    location: 'Chennai, India',
    featured: false,
    clockHour: 4.5,
    certificatePdf: '/certificates/internship-and-workshop.pdf',
    certificateLabel: 'View Participation Certificate (Page 2)',
    certificateRef: 'iHub-Data · IEEE · Panimalar',
    summary:
      'Intensive collaborative workshop covering applied environmental and water dataset preparation, exploratory analytics, modeling workflows, and evidence-backed interpretation.',
    highlights: [
      'Jointly organized by Panimalar Engineering College (Dept. of AI & DS) and iHub-Data, IIIT Hyderabad.',
      'Structured hands-on data cleaning, analytical exploration, and visualization for environmental & water datasets.',
      'Verified by official Certificate of Participation (included in portfolio viewer).',
    ],
    tags: ['Data Analytics', 'Environmental Data', 'Python', 'iHub-Data'],
  },
  {
    id: 'rams-ai-intern',
    indexLabel: '02',
    type: 'Internship · Featured',
    title: 'Artificial Intelligence & Product Development Intern',
    organization: 'RAMS AI Technologies',
    date: 'Dec 7 – 28, 2026',
    location: 'Mayiladuthurai, India',
    featured: true,
    clockHour: 7.5,
    certificatePdf: '/certificates/internship-and-workshop.pdf',
    certificateLabel: 'View Internship Certificate (Page 1)',
    certificateRef: 'Cert No: RAMS/INT/2026/05',
    summary:
      'Contributing to AI-enabled product engineering — connecting prompt engineering, LLM workflows, and full-stack application interfaces into practical, user-ready systems.',
    highlights: [
      'Officially certified internship (Certificate No.: RAMS/INT/2026/05) awarded Dec 28, 2026.',
      'Architected and iterated on product features blending generative AI capabilities with modern web stacks.',
      'Focused on reliable backend contracts, responsive UI states, and clean end-to-end user journeys.',
    ],
    tags: ['Generative AI', 'Product Development', 'Full-Stack', 'RAMS AI'],
  },
];

export const rolesData = [
  {
    id: 'genai',
    title: 'Generative AI',
    subtitle: 'LLM Workflows, RAG & Agents',
    icon: 'Sparkles',
    angle: -18,
    offsetX: -270,
    offsetY: 16,
    summary:
      'Prompt-engineered assistants, Gemini API integrations, retrieval-augmented generation (RAG), and allergy/inventory-aware guardrails.',
    capabilities: ['Gemini API', 'RAG Pipelines', 'Prompt Engineering', 'AI Agents'],
    screenCode: 'pipeline.rag.query({ ctx: "live_db" })',
  },
  {
    id: 'webdev',
    title: 'Web Development',
    subtitle: 'React 19, Vite & Tailwind UI',
    icon: 'Monitor',
    angle: -6,
    offsetX: -92,
    offsetY: -22,
    summary:
      'Multi-role portals, glassmorphic dashboards, live TV queue displays, drag-and-drop scheduling boards, and GST-ready business web apps.',
    capabilities: ['React 19', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    screenCode: '<Portal role="nurse" shifts={3} />',
  },
  {
    id: 'gamedev',
    title: 'Game & Mobile Apps',
    subtitle: 'Apex Drive · Kotlin & Compose',
    icon: 'Gamepad2',
    angle: 6,
    offsetX: 92,
    offsetY: -22,
    summary:
      'Exploring interactive automotive/game UI mechanics and native Android builds like Apex Drive using Kotlin Coroutines, Jetpack Compose, and Material 3.',
    capabilities: ['Apex Drive APK', 'Jetpack Compose', 'Material 3', 'Motion Loops'],
    screenCode: 'ApexDriveApp(theme = Material3Dark)',
    href: '#projects',
  },
  {
    id: 'backend',
    title: 'Data & Backend Systems',
    subtitle: 'APIs, Queues & Databases',
    icon: 'Database',
    angle: 18,
    offsetX: 270,
    offsetY: 16,
    summary:
      'Conflict-free booking APIs, two-partition priority SQS lanes, SLA breach sweeps, dead-letter escalations, and relational/document modeling.',
    capabilities: ['Laravel 12', 'Node & Express', 'MySQL / MariaDB', 'MongoDB'],
    screenCode: 'sqs.dispatch({ partition: "P1", sla: "15m" })',
  },
];

export const skillsData = [
  {
    name: 'React',
    category: 'Frontend',
    note: 'Multi-role portals, interactive steppers, live queues, and state-driven UIs.',
  },
  {
    name: 'Vite',
    category: 'Frontend',
    note: 'Fast HMR dev server and lean production bundling for modern web apps.',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    note: 'Strict 60-30-10 design systems, dark/light theming, and responsive grids.',
  },
  {
    name: 'Laravel',
    category: 'Backend',
    note: 'REST APIs, role-based access control, and GST billing workflows in AuraCare AI.',
  },
  {
    name: 'Node.js',
    category: 'Backend',
    note: 'Event-driven services powering priority-weighted SQS ticketing and SLA sweeps.',
  },
  {
    name: 'Express.js',
    category: 'Backend',
    note: 'Structured REST endpoints, auto-triage routes, and middleware validation.',
  },
  {
    name: 'Python',
    category: 'AI & Data',
    note: 'Environmental/water data analytics workflows and AI prototyping scripts.',
  },
  {
    name: 'MySQL',
    category: 'Database',
    note: 'Relational schemas for clinic slots, live pharmacy inventory, and ticketing logs.',
  },
  {
    name: 'MongoDB',
    category: 'Database',
    note: 'Document modeling, AI data strategy, and MongoDB University certified workflows.',
  },
  {
    name: 'Gemini AI',
    category: 'AI & Data',
    note: 'Powering Symptom Triage, Allergy Guard, and live-inventory Pharmacy Assistant.',
  },
  {
    name: 'RAG',
    category: 'AI & Data',
    note: 'Grounding LLM responses with curated domain context for trustworthy outputs.',
  },
  {
    name: 'Vector Search',
    category: 'AI & Data',
    note: 'Semantic retrieval fundamentals for matching user intent to stored knowledge.',
  },
  {
    name: 'Jetpack Compose',
    category: 'Android',
    note: 'Native declarative UI, Material 3, and animations packaged inside Apex Drive APK.',
  },
  {
    name: 'Cloudinary',
    category: 'Cloud',
    note: 'Reliable media & attachment uploads integrated into DataPulse SQS.',
  },
];

export const defaultFocusOrder = [
  {
    id: 'focus-ai',
    title: 'Generative AI & Agent Workflows',
    subtitle: 'Gemini API · RAG · Prompt Engineering',
  },
  {
    id: 'focus-fullstack',
    title: 'Full-Stack Web Product Engineering',
    subtitle: 'React 19 · Laravel 12 · Node.js · Express.js',
  },
  {
    id: 'focus-mobile',
    title: 'Android & Interactive App Builds',
    subtitle: 'Kotlin Coroutines · Jetpack Compose · Material 3',
  },
  {
    id: 'focus-queues',
    title: 'Backend Logic, SLAs & Data Integrity',
    subtitle: 'MySQL · MongoDB · Two-Partition SQS Design',
  },
];

export const projectsData = [
  {
    id: 'auracare-ai',
    title: 'AuraCare AI — Telemedicine & Clinic OS',
    categories: ['AI Systems', 'Full-Stack'],
    image: '/auracare.png',
    fallbackTag: 'CLINIC OS · 4 PORTALS',
    demoSupport: 'Demo Desk: 9876500001 · 9876500002',
    tech: ['React 19', 'Vite', 'Tailwind CSS', 'Laravel 12 REST API', 'MySQL', 'Gemini API'],
    status: 'Production System',
    steps: {
      problem:
        'Outpatient clinics often struggle with waiting-room congestion, double-booked doctor slots, disconnected nursing shift handovers, scattered paper prescriptions, and manual GST separation between consultations and medicines.',
      built:
        'Built 4 strict role-based portals (Patient, Doctor, Receptionist, and a standalone Nurse portal with a 3-shift weekly timetable & drag-and-drop leave replacement). Added conflict-free slot booking, Live Token Queue & Waiting Room TV Display, AI Symptom Triage & Allergy Guard, a floating Gemini AI Pharmacy Assistant connected to live MySQL inventory, compliant GST billing (0% consultation / 5% medicines), downloadable PDF prescriptions, and QR Patient ID cards.',
      result:
        'Unifies clinical intake, live waiting-room visibility, shift coverage, AI-assisted safety checks, pharmacy stock lookups, and compliant GST invoicing inside one cohesive platform.',
    },
    highlights: [
      '4 Strict Role Portals (incl. Nurse 3-shift timetable)',
      'AI Symptom Triage & Allergy Guard',
      'Gemini Pharmacy Assistant on live MySQL stock',
      '0% / 5% GST Billing · PDF Rx · QR Patient ID',
    ],
  },
  {
    id: 'datapulse-sqs',
    title: 'DataPulse SQS — Autonomous Data Maintenance & Priority-Weighted SQS Ticketing Engine',
    categories: ['AI Systems', 'Full-Stack'],
    image: '/datapulse.png',
    fallbackTag: 'TWO-PARTITION SQS ENGINE',
    demoSupport: 'Autonomous Queue & SLA Engine',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL / MariaDB', 'Cloudinary'],
    status: 'Production System',
    steps: {
      problem:
        'Standard flat ticket queues treat urgent production data failures the same as routine maintenance, allowing duplicate incidents to pile up and critical SLAs to breach silently.',
      built:
        'Engineered a 2-panel (User + Admin Command) autonomous ticketing platform with Two-Partition SQS priority lanes: Partition 1 Emergency (P1 Red 15m SLA & P2 Yellow 1h SLA) and Partition 2 Standard (P4 Blue 4h SLA & P3 Green 24h SLA). Implemented auto-triage, duplicate grouping, SLA breach sweeps with dead-letter escalations, live SQS logs, and Cloudinary uploads.',
      result:
        'Gives operations teams immediate separation between emergency data incidents and scheduled maintenance, with transparent countdown timers, automated duplicate folding, and full audit logs.',
    },
    highlights: [
      'Partition 1: P1 (15m SLA) & P2 (1h SLA)',
      'Partition 2: P4 (4h SLA) & P3 (24h SLA)',
      'Auto-triage & duplicate ticket grouping',
      'SLA breach sweep & dead-letter escalations',
    ],
  },
  {
    id: 'apex-drive',
    title: 'Apex Drive — Native Android App',
    categories: ['Mobile App'],
    image: '/apex-drive/apex-drive-art.jpg',
    appIcon: '/apex-drive/icon-round.png',
    apkDownload: '/apex-drive/Apex-Drive.apk',
    apkSize: '18.5 MB APK',
    fallbackTag: 'ANDROID APP · INSTALLABLE APK',
    demoSupport: 'Packaged Android Build (APK)',
    tech: [
      'Kotlin Coroutines',
      'Jetpack Compose',
      'Material 3',
      'AndroidX ViewModel',
      'Compose Animation',
    ],
    status: 'Built & Packaged (APK)',
    steps: {
      problem:
        'Wanted to take automotive-inspired interactive UI design beyond the browser into a fast, standalone native Android application ready to install directly on devices.',
      built:
        'Developed and packaged Apex Drive as a native Android APK built with Kotlin Coroutines, Jetpack Compose declarative UI, Material 3 components, Compose Animation transitions, AndroidX Lifecycle/ViewModel state management, and custom adaptive launcher artwork.',
      result:
        'Shipped as a clean 18.5 MB installable Android package (`Apex-Drive.apk`) supporting arm64-v8a, armeabi-v7a, x86, and x86_64 architectures — available to download directly below.',
    },
    highlights: [
      'Native Jetpack Compose + Material 3 UI',
      'Kotlin Coroutines & Lifecycle ViewModel',
      'Custom adaptive icon & supercar artwork',
      'Multi-ABI packaged APK (18.5 MB download)',
    ],
  },
  {
    id: 'enterprise-retail-gst',
    title: 'Enterprise Retail & Customer GST Billing Portal',
    categories: ['Full-Stack'],
    image: null,
    fallbackTag: 'CONFIDENTIAL CLIENT · LIVE ON VERCEL',
    demoSupport: 'Client identity strictly hidden',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Role-Based Auth', 'GST Billing', 'Vercel'],
    status: 'Deployed Live on Vercel',
    steps: {
      problem:
        'A private retail operation needed a protected internal workspace to handle onboarding, day-to-day store operations, accurate customer GST billing, expense tracking, and tax reporting without fragmented spreadsheets.',
      built:
        'Created a role-protected staff enterprise workspace featuring a first-time setup flow, store operations management, customer GST billing, expense analytics, an Auditor Hub for tax and financial reporting, and automated customer birthday alerts. Client branding and sensitive details remain strictly hidden.',
      result:
        'Delivered and deployed live on Vercel as a unified daily workspace streamlining invoicing, internal expense visibility, tax-ready audit reporting, and proactive customer outreach.',
    },
    highlights: [
      'Role-protected workspace & first-time setup flow',
      'Customer GST billing & expense analytics',
      'Auditor Hub for tax & financial reporting',
      'Automated customer birthday alerts',
    ],
  },
];

export const certificationMetrics = [
  { label: 'Certifications', value: 6, max: 6, display: '6' },
  { label: 'Shipped Builds', value: 4, max: 4, display: '4' },
  { label: 'AI Internship', value: 1, max: 1, display: '1' },
];

export const issuerAvatars = [
  { id: 'dff', abbr: 'DF', name: 'Dubai Future Foundation', accent: 'bg-[#2D0F18] text-[#FF2442]' },
  { id: 'mdb', abbr: 'MD', name: 'MongoDB University', accent: 'bg-[#1E1A14] text-[#5ce19c]' },
  { id: 'iiith', abbr: 'IH', name: 'IIIT Hyderabad (iHub-Data)', accent: 'bg-[#36121D] text-[#FF7A8F]' },
  { id: 'rams', abbr: 'RA', name: 'RAMS AI Technologies', accent: 'bg-[#3D1420] text-[#FF2442]' },
];

export const certificationsData = [
  {
    id: 'one-million-prompters',
    title: 'One Million Prompters (Prompt Engineering for AI Systems)',
    issuer: 'Dubai Future Foundation / Dubai Centre for AI',
    date: 'Certified',
    badge: 'DF',
    category: 'Prompt Engineering',
    credentialId: 'Verified PDF',
    pdfUrl: '/certificates/one-million-prompters.pdf',
    pdfPage: 1,
    focus: 'Structured prompting, reliable LLM instructions, and practical AI system design.',
  },
  {
    id: 'mongodb-basics',
    title: 'MongoDB Basics for Students',
    issuer: 'MongoDB University',
    date: 'Aug 27, 2026',
    badge: 'MD',
    category: 'Database',
    credentialId: 'MDB6lfuixnxnt',
    pdfUrl: '/certificates/mongodb-certificates.pdf',
    pdfPage: 1,
    focus: 'Document data modeling, CRUD foundations, and querying fundamentals.',
  },
  {
    id: 'ai-data-strategy',
    title: 'AI Data Strategy with MongoDB',
    issuer: 'MongoDB University',
    date: 'Certified',
    badge: 'MD',
    category: 'AI Strategy',
    credentialId: 'MDBwe2pi0m4s7',
    pdfUrl: '/certificates/mongodb-certificates.pdf',
    pdfPage: 2,
    focus: 'Designing operational data foundations that support production AI applications.',
  },
  {
    id: 'rag-mongodb',
    title: 'RAG with MongoDB',
    issuer: 'MongoDB University',
    date: 'Certified',
    badge: 'MD',
    category: 'Generative AI',
    credentialId: 'MDBi50jj2tay6',
    pdfUrl: '/certificates/mongodb-certificates.pdf',
    pdfPage: 3,
    focus: 'Grounding language models with retrieval pipelines backed by MongoDB.',
  },
  {
    id: 'vector-search',
    title: 'Vector Search Fundamentals',
    issuer: 'MongoDB University',
    date: 'Certified',
    badge: 'MD',
    category: 'Semantic Retrieval',
    credentialId: 'MDBx308mitxtp',
    pdfUrl: '/certificates/mongodb-certificates.pdf',
    pdfPage: 4,
    focus: 'Embeddings, similarity search concepts, and vector indexing fundamentals.',
  },
  {
    id: 'ai-agents-mongodb',
    title: 'AI Agents with MongoDB',
    issuer: 'MongoDB University',
    date: 'Certified',
    badge: 'MD',
    category: 'AI Agents',
    credentialId: 'MDB8hqb3xum1',
    pdfUrl: '/certificates/mongodb-certificates.pdf',
    pdfPage: 5,
    focus: 'Architecting tool-using AI agents with persistent memory and structured data access.',
  },
];

export const officialDocuments = [
  {
    id: 'rams-cert',
    title: 'RAMS AI Internship Certificate',
    subtitle: 'Artificial Intelligence & Product Development Intern · RAMS/INT/2026/05',
    badge: 'RA',
    pdfUrl: '/certificates/internship-and-workshop.pdf',
    pdfPage: 1,
    note: 'Scanned PDF (page 1 — download/rotate if needed in viewer).',
  },
  {
    id: 'iiith-cert',
    title: 'IIIT Hyderabad × Panimalar Workshop Certificate',
    subtitle: '6-Day Hands-on Workshop — Environmental & Water Data Analytics (Dec 2025)',
    badge: 'IH',
    pdfUrl: '/certificates/internship-and-workshop.pdf',
    pdfPage: 2,
    note: 'Scanned PDF (page 2 — download/rotate if needed in viewer).',
  },
];

export const contactChips = [
  'AI Agent / Chatbot',
  'Web App',
  'GST Billing System',
  'Android App',
  'Full-Stack Project',
];

export const timelineStops = [
  { value: 1, label: '1 Week' },
  { value: 2, label: '2 Weeks' },
  { value: 3, label: '3 Weeks' },
  { value: 4, label: '1 Month' },
  { value: 5, label: '6 Weeks' },
  { value: 6, label: '2 Months' },
  { value: 7, label: '10 Weeks' },
  { value: 8, label: '3 Months' },
];
