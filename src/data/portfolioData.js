// كل بيانات الموقع في ملف واحد، حتى يكون تعديلها سهلًا
// دون لمس مكوّنات الواجهة.

export const profile = {
  name: "Ebrahem Elmetwaly",
  role: "Frontend Developer (React.js)",
  tagline:
    "I build clean, responsive web interfaces with React, and Android apps with Kotlin.",
  location: "Mansoura, Egypt",
  photo: `${import.meta.env.BASE_URL}profile.jpg`,
  github: "https://github.com/ebrahemelmetwaly",
  linkedin: "https://www.linkedin.com/in/ebrahem-elmetwaly-27999132a/",
};

export const aboutText = [
  "Computer Science student at Misr Higher Institute for Commerce and Computers in Mansoura (MET), and a Frontend Developer trainee at the National Telecommunication Institute (NTI), specializing in React.js.",
  "I enjoy turning ideas into practical, user-friendly software: responsive web interfaces with React, Android applications with Kotlin and Jetpack Compose, and REST APIs with databases and authentication.",
  "I also contribute to open source, where I investigate issues, improve existing code, write tests, and collaborate with other developers through Git and GitHub.",
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Responsive Design"],
  },
  {
    title: "Mobile",
    skills: ["Kotlin", "Jetpack Compose", "Android Studio"],
  },
  {
    title: "Backend & Tools",
    skills: ["Node.js", "Express", "REST APIs", "SQL", "Git", "GitHub"],
  },
];

export const projects = [
  {
    title: "FitGym",
    type: "Android App",
    category: "Mobile",
    badge: "FEATURED",
    icon: "🏋️",
    image: "projects/fitgym.jpg",
    color: "#0f766e",
    description:
      "A complete gym training app with 48 exercises, training plans, and workout tracking for sets, reps, and weights.",
    tools: ["Kotlin", "Jetpack Compose"],
    link: "https://github.com/ebrahemelmetwaly/FitGym",
  },
  {
    title: "Library Management Website",
    type: "Full-Stack Web App",
    category: "Web",
    badge: "FULL-STACK",
    icon: "📚",
    image: "projects/library.jpg",
    color: "#4338ca",
    description:
      "A library platform with registration and login, book browsing and search, categories, favorites, ratings, and PDF reading.",
    tools: ["JavaScript", "Node.js", "Express", "SQL Server"],
    link: "https://github.com/ebrahemelmetwaly/Library-Management",
  },
  {
    title: "Open Source — Hyperledger Solang",
    type: "Open Source Contribution",
    category: "Open Source",
    badge: "COMMUNITY",
    icon: "⚙️",
    image: "projects/solang.jpg",
    color: "#0369a1",
    description:
      "Contributing to the Solang compiler project: fixing issues, adding tests, and improving documentation through pull requests.",
    tools: ["Git", "GitHub", "Testing"],
    link: "https://github.com/ebrahemelmetwaly",
  },
  {
    title: "ShopEase Store",
    type: "E-commerce Website",
    category: "Web",
    badge: "LIVE",
    icon: "🛒",
    image: "projects/shopease.jpg",
    color: "#147d74",
    description:
      "A lively e-commerce store with real product photos, search, filters, wishlist, and a cart saved in the browser.",
    tools: ["React.js", "JavaScript", "CSS3"],
    link: "https://ebrahemelmetwaly.github.io/shop-ease/",
  },
  {
    title: "TaskFlow",
    type: "Arabic Task Manager",
    category: "Web",
    badge: "LIVE",
    icon: "✅",
    image: "projects/taskflow.jpg",
    color: "#0b5a53",
    description:
      "A fully Arabic RTL task manager with categories, priorities, due dates, filters, and an animated progress ring.",
    tools: ["React.js", "JavaScript", "CSS3"],
    link: "https://ebrahemelmetwaly.github.io/task-flow/",
  },
];

export const services = [
  {
    title: "Web Interfaces",
    description:
      "Responsive, clean web pages and interfaces built with React.js, HTML, and CSS.",
  },
  {
    title: "Android Apps",
    description:
      "Practical Android applications built with Kotlin and Jetpack Compose.",
  },
  {
    title: "APIs & Databases",
    description:
      "REST APIs with authentication and database integration for full-stack projects.",
  },
];
