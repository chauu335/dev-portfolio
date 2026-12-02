// All site copy in one place. Edit text here; components only handle layout.

export const profile = {
  name: "Thomas Ngo",
  role: "Software Developer",
  resume: "/Thomas_Ngo_resume.pdf",
  email: "hoangchau2310@gmail.com",
  location: "Edmonton, AB",
  linkedin: "https://www.linkedin.com/in/thomas-ngo-280539327",
  github: "https://github.com/chauu335",
};

export const home = {
  eyebrow: "Computing Science (Honours) · University of Alberta",
  headline: "Seamless experience?",
  headlineEm: "A thoughtful design it is.",
  intro:
    "Hiya! I'm Chau (Thomas). I thrive on building practical software, whether it's designing intelligent systems or crafting full-stack web apps.",
};

export const about = {
  paragraphs: [
    "I'm a computing science student with a deep curiosity for machine learning and software engineering. I love building things that are not only functional but intuitive and thoughtfully crafted, always keeping the human experience at the heart of the work.",
    "When I'm not coding, you'll find me digging into tech trends, doing graphic design, or adventuring inside a good book.",
  ],
  education: "B.Sc. Computing Science (Honours) · University of Alberta · 2023 – 2027 · GPA 3.9 / 4.0",
  skills: [
    { group: "Languages", items: ["Python", "Java", "TypeScript", "JavaScript", "C / C++", "C#", "SQL", "R"] },
    { group: "AI & Data", items: ["PyTorch", "Scikit-learn", "NumPy", "Pandas", "OpenCV", "LLM APIs"] },
    { group: "Web", items: ["React", "Node.js", "Express", "Spring Boot", "Django", "Flask", "TanStack Query"] },
    { group: "Data stores", items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Firestore"] },
    { group: "DevOps", items: ["Docker", "RabbitMQ", "CI/CD", "Git", "Linux", "Heroku"] },
  ],
};

export type Project = {
  title: string;
  context: string;
  stack: string[];
  summary: string;
  /** Optional: projects without a public link show no button. */
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    title: "Agri Rescue Platform",
    context: "Internship · Viettel · May – Jul 2026",
    stack: ["Java", "Spring Boot", "React", "TypeScript", "PostgreSQL", "RabbitMQ", "Docker"],
    summary:
      "Microservices platform for rescuing surplus agricultural produce: 7 services behind a JWT-secured gateway, event-driven with RabbitMQ and the outbox pattern, and a state machine with locking that enforces the produce lifecycle. React dashboard with a Gemini-powered analytics assistant.",
    link: { label: "View on GitHub", href: "https://github.com/chauu335/agri-rescue-platform" },
  },
  {
    title: "Boardwise",
    context: "natHacks 2026 · Nov 2026",
    stack: ["React", "TypeScript", "TanStack Query", "Django REST", "PostgreSQL", "Docker"],
    summary:
      "LLM-powered assistant that helps Alberta workers document workplace harassment. Built the chat interface with a RAG pipeline, conversations that sync to an incident timeline, read-aloud replies, English and French support, and PDF export, responsive down to 320px and WCAG-accessible.",
    link: { label: "View on GitHub", href: "https://github.com/Avg-user/boardwise" },
  },
  {
    title: "SocialDistribution",
    context: "CMPUT 404 · Team of 5 · Fall 2026",
    stack: ["Python", "Django", "Django REST", "PostgreSQL", "Heroku", "JavaScript"],
    summary:
      "Distributed social network where independent servers share posts with each other. Built federated node management, hardened server-to-server requests, an image hosting API that delivers to remote followers, and admin APIs with role-based access control. Deployed on Heroku.",
    // no public repo (course project), so no link button
  },
  {
    title: "Optimizer Animated Visualizer",
    context: "Personal project · May 2026",
    stack: ["Python", "NumPy", "React", "TypeScript", "Recharts", "Railway"],
    summary:
      "Full-stack benchmarking platform for 12 ML optimizer and kernel combinations: a Python/NumPy engine behind a REST API, and a React dashboard with playback controls and animated learning curves. Deployed on Railway with CI/CD.",
    link: { label: "View on GitHub", href: "https://github.com/chauu335/optimizer-visualizer" },
  },
  {
    title: "Event Lottery App",
    context: "CMPUT 301 · Oct – Dec 2025",
    stack: ["Java", "Android SDK", "Firebase", "JUnit", "CI/CD"],
    summary:
      "Native Android app for event sign-up lotteries: real-time Firestore sync for lottery pools and QR check-ins, role-based workflows for admins, organizers and participants, push notifications, and a CI/CD pipeline with JUnit tests.",
    link: { label: "View on GitHub", href: "https://github.com/CMPUT301F25basket/shopping-basket" },
  },
];

export const experience = [
  {
    when: "May – Jul 2026",
    role: "Software Engineering Intern",
    org: "Viettel Military Industry and Telecoms Group · Remote / Hanoi",
    points: [
      "Owned the Agri Rescue Platform from system design through delivery, covering both backend and frontend (see Projects).",
      "Worked remotely with the Hanoi-based team in Agile/Scrum sprints.",
      "Presented and defended the finished platform to company leadership.",
    ],
  },
  {
    when: "May – Aug 2026",
    role: "Software & Digital Operations Intern",
    org: "Cosmos Collision Ltd · Calgary",
    points: [
      "Built a Chrome extension that extracts data from collision estimate PDFs and fills Mitchell intake forms, cutting manual entry and transcription errors.",
      "Wrote standard operating procedures and ran daily operations for 3D scanning, 3D printing and CNC carving equipment.",
    ],
  },
];

export const leadership = [
  { when: "2025 – 2026", role: "VP of Marketing", org: "UAlberta Book Club" },
  { when: "Oct 2024", role: "Student Volunteer", org: "UofA Computing Science Department" },
];

export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
