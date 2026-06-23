export const personalInfo = {
  name: "Vikas Gunjal",
  title: "Full Stack Developer",
  subtitle: "React · Python · Firebase · AI",
  location: "Pune, Maharashtra, India",
  email: "vikasgunjal619@gmail.com",
  phone: "+91 93254 49737",
  github: "https://github.com/Vikstar-wi",
  linkedin: "https://www.linkedin.com/in/vikasgunjal",
  bio: "Full Stack Developer with 8+ months of hands-on project experience building and deploying production-grade web applications. Transitioned from Mechanical Engineering — I bring structured analytical thinking to every codebase. I build with React 19, TypeScript, Python, and Firebase, and I'm actively expanding into AI-powered application development.",
  bioShort: "Building fast, production-ready web apps with React & Python. Engineering background meets software craftsmanship.",
  resumeUrl: "#",
  availableForWork: true,
};

export const skills = [
  {
    category: "Frontend",
    color: "indigo",
    items: [
      { name: "React 19", level: 88 },
      { name: "JavaScript ES6+", level: 85 },
      { name: "TypeScript", level: 72 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML5 / CSS3", level: 92 },
      { name: "Vite", level: 85 },
    ],
  },
  {
    category: "State & Logic",
    color: "purple",
    items: [
      { name: "Zustand", level: 85 },
      { name: "Context API", level: 88 },
      { name: "Redux", level: 70 },
      { name: "React Hook Form", level: 80 },
      { name: "React Router", level: 85 },
    ],
  },
  {
    category: "Backend",
    color: "cyan",
    items: [
      { name: "Python", level: 82 },
      { name: "Django / DRF", level: 75 },
      { name: "FastAPI", level: 70 },
      { name: "Firebase", level: 82 },
      { name: "REST APIs", level: 88 },
    ],
  },
  {
    category: "Data & Tools",
    color: "violet",
    items: [
      { name: "NumPy / Pandas", level: 75 },
      { name: "Recharts", level: 85 },
      { name: "Git / GitHub", level: 88 },
      { name: "Netlify / Vercel", level: 85 },
      { name: "SQL", level: 72 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Book Management System",
    category: "Full Stack",
    tags: ["React 19", "Zustand", "Tailwind CSS", "MockAPI", "Google Books API", "Vite"],
    description:
      "Full CRUD library tracker with global state management using Zustand, real-time debounced search, genre filtering, and Google Books API integration for importing published books directly into a personal library.",
    highlights: [
      "Zero prop-drilling across 12 components via Zustand store",
      "Google Books API with custom normalizer layer",
      "Real-time debounced search with genre filtering",
      "MockAPI hosted backend with CRUD operations",
    ],
    liveUrl: "https://book-manager1.netlify.app/",
    githubUrl: "https://github.com/Vikstar-wi/Book-Manager",
    featured: true,
    gradient: "from-indigo-500 to-purple-600",
    emoji: "📚",
  },
  {
    id: 2,
    title: "Finance Dashboard",
    category: "Frontend",
    tags: ["React 19", "Context API", "Recharts", "Tailwind CSS v4", "LocalStorage"],
    description:
      "Multi-page personal finance tracker with Overview, Transactions, and Insights pages. Handles 1,000+ row tables with real-time search and multi-field filtering. Role-based UI with Admin and Viewer access levels.",
    highlights: [
      "1,000+ row table with real-time search & sorting",
      "Recharts Area, Bar, and Donut visualisations",
      "Role-based UI (Admin / Viewer) on client side",
      "Zero prop-drilling with Context API global state",
    ],
    liveUrl: "https://finance-dashboardapp.netlify.app/",
    githubUrl: "https://github.com/Vikstar-wi/Finance-Dashboard",
    featured: true,
    gradient: "from-cyan-500 to-teal-600",
    emoji: "📊",
  },
  {
    id: 3,
    title: "Real-time Chat Application",
    category: "Full Stack",
    tags: ["React", "Firebase Auth", "Firebase Realtime DB", "Tailwind CSS"],
    description:
      "Live messaging app with instant message delivery via Firebase Realtime Database subscriptions. Features Google sign-in, typing indicators, message timestamps, and read receipts in a fully responsive interface.",
    highlights: [
      "Instant delivery via Firebase Realtime Database",
      "Google OAuth sign-in with session management",
      "Typing indicators and read receipts",
      "Fully responsive mobile-first layout",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/Vikstar-wi",
    featured: true,
    gradient: "from-violet-500 to-pink-600",
    emoji: "💬",
  },
];

export const experience = [
  {
    id: 1,
    role: "Python Full Stack Developer Intern",
    company: "SevenMentor & Training Pvt. Ltd.",
    period: "Sep 2025 – May 2026",
    note: "Full-time training programme",
    type: "dev",
    bullets: [
      "Completed 8-month intensive programme building production-grade web apps with React, TypeScript, Python, and Firebase.",
      "Architected reusable component systems and global state solutions with Zustand and Context API.",
      "Applied Python data libraries (NumPy, Pandas, Matplotlib) for data analysis and visualisation tasks.",
      "Maintained clean version history across all projects using Git/GitHub with feature branching.",
    ],
  },
  {
    id: 2,
    role: "Production Engineer Intern",
    company: "Intervalve Poonawalla Pvt. Ltd.",
    period: "Aug 2025 – Nov 2025",
    note: "Concurrent with above; separate role",
    type: "eng",
    bullets: [
      "Leveraged SAP ERP to track production orders and manage operational data, reducing manual reconciliation effort.",
      "Documented end-to-end production workflows enabling faster onboarding and reducing process ambiguity.",
      "Collaborated cross-functionally across quality, procurement, and logistics — skills directly transferable to agile software teams.",
    ],
  },
];

export const education = [
  {
    degree: "B.E. — Mechanical Engineering",
    institution: "PES Modern College of Engineering, Pune",
    period: "Jul 2022 – May 2025",
  },
  {
    degree: "Diploma — Mechanical Engineering",
    institution: "MAEER's MIT Polytechnic, Pune",
    period: "Jul 2018 – May 2022",
  },
];

export const certifications = [
  "Web Development — HTML, CSS, JavaScript · Seven Mentor Institute",
  "React JS — Component Architecture, Hooks, State Management · Seven Mentor Institute",
  "Python Programming & Data Analysis — NumPy, Pandas, Matplotlib · Seven Mentor Institute",
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
