// All of the site's content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Tagash Kebena",
  firstName: "Tagash",
  role: "Full-Stack Web Developer",
  location: "Beaverton, OR",
  email: "tagashkebena68@gmail.com",
  github: "https://github.com/Tagashk",
  // Add your LinkedIn URL when you create one, e.g. "https://www.linkedin.com/in/...". The links appear automatically.
  linkedin: "",
  // Put your resume at public/resume.pdf, then set this to "/resume.pdf". The resume buttons stay hidden while it is "".
  resume: "",
  photo: "/tagash.jpg",
  status: "Available for opportunities",
  intro:
    "I build full-stack web apps with React, Next.js, Node.js and MySQL, from clean, responsive interfaces to secure APIs, databases and AI features.",
  about: [
    "I’m a full-stack web developer training at Evangadi Tech, where I build real projects from end to end: React frontends, Node.js and Express APIs, and MySQL databases.",
    "Before moving into software, I earned a B.Sc. in Electrical and Computer Engineering. That background taught me to break hard problems into small pieces and to think about how whole systems fit together, and I bring the same approach to debugging and designing web apps.",
    "Lately I’ve been working with Next.js, TypeScript and AI APIs like Google Gemini. My goal is to join a team where I can ship useful products, keep learning from experienced engineers, and grow into a strong full-stack engineer.",
  ],
  facts: [
    { label: "Location", value: "Beaverton, OR" },
    { label: "Focus", value: "Full-stack web development" },
    { label: "Education", value: "B.Sc. Electrical & Computer Engineering" },
    { label: "Training", value: "Evangadi Tech" },
  ],
};

// The page sections, used by the top menu and the footer's quick links.
export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

// Shown in the footer under your name.
export const footer = {
  title: "Full Stack AI Developer",
  tagline: "Building modern applications and intelligent digital solutions.",
};

// `icon` picks the icon shown on the card (see components/Skills.tsx).
export const skills = [
  { name: "HTML", icon: "html", note: "Semantic, accessible markup" },
  { name: "CSS", icon: "css", note: "Responsive layouts, Tailwind" },
  { name: "JavaScript", icon: "js", note: "ES2020+, async, DOM" },
  { name: "React", icon: "react", note: "Hooks, routing, state" },
  { name: "Node.js", icon: "node", note: "Server-side JavaScript" },
  { name: "Express.js", icon: "express", note: "REST APIs, middleware" },
  { name: "MySQL", icon: "mysql", note: "Schema design, SQL queries" },
  { name: "Git", icon: "git", note: "Branching, version control" },
  { name: "GitHub", icon: "github", note: "Repos, pull requests" },
  { name: "REST APIs", icon: "api", note: "Design and integration" },
  { name: "JWT Authentication", icon: "jwt", note: "Secure login, protected routes" },
  { name: "Gemini AI", icon: "ai", note: "Chatbots, AI-assisted features" },
] as const;

export const alsoWorkingWith = ["TypeScript", "Next.js", "Tailwind CSS", "Bootstrap", "Vite", "VS Code"];

export type Project = {
  title: string;
  description: string;
  highlights?: string[];
  stack: string[];
  image?: string; // screenshot in /public/projects; without one a designed placeholder is shown
  github?: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "AI-Powered Evangadi Forum",
    featured: true,
    description:
      "A full-stack question-and-answer community with a built-in AI assistant. Students ask and answer questions while Google Gemini helps them find answers, and admins and moderators keep the community healthy.",
    highlights: [
      "AI chatbot powered by Google Gemini",
      "User authentication with JWT",
      "Question and answer management",
      "Admin dashboard",
      "Moderator management",
      "Reporting system",
      "MySQL database",
    ],
    stack: ["React", "Vite", "Node.js", "Express", "MySQL", "Gemini API", "JWT"],
    image: "/projects/forum-2.jpg",
    github: "https://github.com/Tagashk/ai-powered-forum-use",
    demo: "https://www.tagash.com",
  },
  {
    title: "CINESTREAM",
    description:
      "An AI-powered, Netflix-style movie app. Its “Ask AI” finder lets you describe a mood and Google Gemini picks titles, shown with real posters, ratings and reasons from TMDB. Includes a featured banner, eight category rows and an Express backend that keeps the API keys secure.",
    stack: ["React", "Vite", "Node.js", "Express", "Gemini API", "TMDB API"],
    image: "/projects/cinestream-2.jpg",
    github: "https://github.com/Tagashk/cinestream-ai-movie-app",
    demo: "https://movies.tagashk.de",
  },
  {
    title: "AI Chat Assistant",
    description:
      "A ChatGPT-style chat app powered by Google Gemini. Each visitor gets a private conversation saved in MySQL, answers render as Markdown with highlighted code, and rate limiting protects the API key.",
    stack: ["React", "Node.js", "Express", "MySQL", "Gemini API"],
    image: "/projects/ai-chat-2.jpg",
    github: "https://github.com/Tagashk/ai-chat-assistant",
    demo: "https://chat.tagashk.de",
  },
];

// Timeline (Experience section). `type` is one of: "education", "training", "certification", "work".
export type TimelineItem = {
  type: "education" | "training" | "certification" | "work";
  title: string;
  place: string;
  period: string;
  detail: string;
};

export const timeline: TimelineItem[] = [
  {
    type: "training",
    title: "Full-Stack Web Development",
    place: "Evangadi Tech",
    period: "In progress",
    detail: "Hands-on training in HTML, CSS, JavaScript, React, Node.js, Express and MySQL through real projects.",
  },
  // Add certifications or jobs here when you have them. Copy, uncomment and fill in:
  // {
  //   type: "certification",
  //   title: "Certificate name",
  //   place: "Issuing organization",
  //   period: "Month Year",
  //   detail: "One line about what it covers.",
  // },
  // {
  //   type: "work",
  //   title: "Job title",
  //   place: "Company name",
  //   period: "Start – End",
  //   detail: "One line about what you built or achieved.",
  // },
  {
    type: "education",
    title: "B.Sc. Electrical and Computer Engineering",
    place: "Hawassa University",
    period: "2008 – 2013",
    detail: "Specialized in power engineering.",
  },
];
