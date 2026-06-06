// ============================================================
// DEVFOLIO — AKSHITH J SHETTY
// ============================================================

export const personal = {
  name: "Akshith J Shetty",
  role: "Full-Stack Developer & AIML Engineer",
  tagline: "Building intelligent web experiences — where React meets AI.",
  bio: "I'm a third-year B.Tech AIML student at NMAM Institute of Technology, actively building full-stack web applications with React.js, Node.js, and modern cloud tools. I enjoy turning complex ideas into clean, performant, and user-friendly products — and I'm always pushing the intersection of web development and machine learning.",
  location: "Karkala, Karnataka, India",
  email: "akshshetty27305@gmail.com",
  phone: "+91 9741468532",
  college: "NMAM Institute of Technology, Nitte",
  degree: "B.Tech – Artificial Intelligence & Machine Learning",
  cgpa: "8.05",
  resumeUrl: "#",
  avatarInitials: "AK",
};

export const social = {
  github: "https://github.com/akshith-shetty27",
  linkedin: "https://linkedin.com/in/akshith-shetty27",
  twitter: "https://twitter.com",
};

export const skills = [
  // Frontend
  { name: "React.js", level: 88, icon: "⚛️", category: "Frontend" },
  { name: "JavaScript", level: 85, icon: "🟨", category: "Frontend" },
  { name: "Tailwind CSS", level: 90, icon: "🎨", category: "Frontend" },
  { name: "HTML5 & CSS3", level: 92, icon: "🌐", category: "Frontend" },
  { name: "Next.js", level: 78, icon: "▲", category: "Frontend" },
  // Backend & DB
  { name: "Node.js", level: 80, icon: "🟢", category: "Backend" },
  { name: "Firebase", level: 82, icon: "🔥", category: "Backend" },
  { name: "Supabase", level: 78, icon: "⚡", category: "Backend" },
  { name: "REST APIs", level: 85, icon: "🔗", category: "Backend" },
  { name: "PostgreSQL", level: 72, icon: "🐘", category: "Backend" },
  // AI / ML
  { name: "Python", level: 85, icon: "🐍", category: "AI/ML" },
  { name: "TensorFlow", level: 75, icon: "🧠", category: "AI/ML" },
  { name: "PyTorch", level: 72, icon: "🔦", category: "AI/ML" },
  { name: "CNN", level: 70, icon: "👁️", category: "AI/ML" },
  { name: "C++", level: 75, icon: "⚙️", category: "AI/ML" },
];

export const projects = [
  {
    id: 1,
    title: "DevFolio",
    description:
      "A fully responsive developer portfolio builder crafted with React.js and Tailwind CSS. Features smooth scroll animations, dark/light theme toggle, EmailJS-powered contact form, and modular components driven by a single config file. Scored 95+ on Lighthouse.",
    tags: ["React.js", "Tailwind CSS", "EmailJS", "Vercel"],
    github: "https://github.com/akshith-shetty27",
    demo: "#",
    featured: true,
    color: "#00D4FF",
    emoji: "🗂️",
  },
  {
    id: 2,
    title: "ShopEase",
    description:
      "A full-stack e-commerce store with dynamic product catalog, category filtering, and search. Persistent cart via React Context API, Firebase Auth for user accounts, and Firestore for real-time order and product data. Deployed on Vercel with CI/CD.",
    tags: ["React.js", "Firebase", "Firestore", "Context API", "Tailwind CSS"],
    github: "https://github.com/akshith-shetty27",
    demo: "#",
    featured: true,
    color: "#FF6B6B",
    emoji: "🛒",
  },
  {
    id: 3,
    title: "TaskFlow",
    description:
      "A full-stack Kanban task manager built on Next.js App Router and Supabase. Features real-time task syncing, drag-and-drop boards, priority labels, and row-level security so each user only ever sees their own data.",
    tags: ["Next.js", "Supabase", "PostgreSQL", "Realtime", "Drag & Drop"],
    github: "https://github.com/akshith-shetty27",
    demo: "#",
    featured: true,
    color: "#7B5EFF",
    emoji: "📋",
  },
  {
    id: 4,
    title: "WeatherNow",
    description:
      "A real-time weather dashboard integrating OpenWeatherMap's REST API via Axios. Includes city search with debounced input, 5-day forecast cards, browser geolocation, animated weather transitions, and secure env-based API key management.",
    tags: ["React.js", "OpenWeatherMap API", "Axios", "Tailwind CSS", "Vercel"],
    github: "https://github.com/akshith-shetty27",
    demo: "#",
    featured: false,
    color: "#FFD700",
    emoji: "🌤️",
  },
];

export const education = [
  {
    degree: "B.Tech – Artificial Intelligence & Machine Learning",
    institution: "NMAM Institute of Technology, Nitte",
    location: "Karkala, India",
    period: "Aug 2023 – Present",
    detail: "CGPA: 8.05",
    icon: "🎓",
  },
  {
    degree: "State Board – PCMC (Pre-University)",
    institution: "Nitte Pre-University College",
    location: "Karkala, India",
    period: "Jun 2020 – Mar 2022",
    detail: "Physics · Chemistry · Maths · Computer Science",
    icon: "📚",
  },
];

export const emailjsConfig = {
  serviceId: "YOUR_SERVICE_ID",
  templateId: "YOUR_TEMPLATE_ID",
  publicKey: "YOUR_PUBLIC_KEY",
};
