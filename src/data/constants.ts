export enum SkillNames {
  JS = "js",
  TS = "ts",
  HTML = "html",
  CSS = "css",
  REACT = "react",
  VUE = "vue",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  EXPRESS = "express",
  POSTGRES = "postgres",
  MONGODB = "mongodb",
  GIT = "git",
  GITHUB = "github",
  PRETTIER = "prettier",
  NPM = "npm",
  FIREBASE = "firebase",
  WORDPRESS = "wordpress",
  LINUX = "linux",
  DOCKER = "docker",
  NGINX = "nginx",
  AWS = "aws",
  VIM = "vim",
  VERCEL = "vercel",
  KOTLIN = "kotlin",
  JAVA = "java",
  ANDROID = "android",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: {
    id: 1,
    name: "js",
    label: "JavaScript",
    shortDescription: "Powering dynamic, responsive web interactions & modern UI.",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  [SkillNames.TS]: {
    id: 2,
    name: "ts",
    label: "TypeScript",
    shortDescription: "Type-safe frontend & full-stack web engineering.",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  [SkillNames.HTML]: {
    id: 3,
    name: "html",
    label: "HTML5",
    shortDescription: "Semantic, SEO-friendly structure for fast websites.",
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  [SkillNames.CSS]: {
    id: 4,
    name: "css",
    label: "CSS3",
    shortDescription: "Clean layouts, smooth animations, and pixel-crisp UI.",
    color: "#264de4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  [SkillNames.REACT]: {
    id: 5,
    name: "react",
    label: "React",
    shortDescription: "Interactive component-driven web interfaces.",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  [SkillNames.VUE]: {
    id: 6,
    name: "vue",
    label: "Vue",
    shortDescription: "Lightweight reactive views for modern web apps.",
    color: "#41b883",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  },
  [SkillNames.NEXTJS]: {
    id: 7,
    name: "nextjs",
    label: "Next.js",
    shortDescription: "Fast SSR, SEO, and production React applications.",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  [SkillNames.TAILWIND]: {
    id: 8,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription: "Rapid, responsive UI systems built with precision.",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  [SkillNames.NODEJS]: {
    id: 9,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "Backend APIs, automation, and server connectivity.",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  [SkillNames.EXPRESS]: {
    id: 10,
    name: "express",
    label: "Express",
    shortDescription: "REST API routing and lightweight backend services.",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  [SkillNames.POSTGRES]: {
    id: 11,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "Structured relational data for scalable backends.",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  [SkillNames.MONGODB]: {
    id: 12,
    name: "mongodb",
    label: "MongoDB",
    shortDescription: "Flexible NoSQL storage for modern web & mobile apps.",
    color: "#47a248",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  [SkillNames.GIT]: {
    id: 13,
    name: "git",
    label: "Git",
    shortDescription: "Clean version control and collaborative workflows.",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  [SkillNames.GITHUB]: {
    id: 14,
    name: "github",
    label: "GitHub",
    shortDescription: "Open-source repositories, CI/CD, and Pages hosting.",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  [SkillNames.PRETTIER]: {
    id: 15,
    name: "prettier",
    label: "Prettier",
    shortDescription: "Consistent formatting and clean, maintainable code.",
    color: "#f7b93a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prettier/prettier-original.svg",
  },
  [SkillNames.NPM]: {
    id: 16,
    name: "npm",
    label: "NPM",
    shortDescription: "Dependency management and modern build tooling.",
    color: "#cb3837",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg",
  },
  [SkillNames.FIREBASE]: {
    id: 17,
    name: "firebase",
    label: "Firebase",
    shortDescription: "Auth, Firestore, real-time sync for Web & Android apps.",
    color: "#ffca28",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  },
  [SkillNames.WORDPRESS]: {
    id: 18,
    name: "wordpress",
    label: "WordPress",
    shortDescription: "Custom business sites and content management.",
    color: "#21759b",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
  },
  [SkillNames.LINUX]: {
    id: 19,
    name: "linux",
    label: "Linux",
    shortDescription: "Server environments, CLI tooling, and deployments.",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  },
  [SkillNames.DOCKER]: {
    id: 20,
    name: "docker",
    label: "Docker",
    shortDescription: "Reproducible containers for reliable backend delivery.",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  [SkillNames.NGINX]: {
    id: 21,
    name: "nginx",
    label: "NginX",
    shortDescription: "Fast static serving and reverse proxy routing.",
    color: "#009639",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg",
  },
  [SkillNames.AWS]: {
    id: 22,
    name: "aws",
    label: "AWS",
    shortDescription: "Scalable cloud hosting and backend infrastructure.",
    color: "#ff9900",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  },
  [SkillNames.VIM]: {
    id: 23,
    name: "vim",
    label: "Vim",
    shortDescription: "Quick terminal editing and productive CLI workflows.",
    color: "#019733",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vim/vim-original.svg",
  },
  [SkillNames.VERCEL]: {
    id: 24,
    name: "vercel",
    label: "Vercel",
    shortDescription: "Instant edge deployments for Next.js & frontend apps.",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  },
  [SkillNames.KOTLIN]: {
    id: 25,
    name: "kotlin",
    label: "Kotlin",
    shortDescription: "Modern, expressive native Android app development.",
    color: "#7f52ff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
  },
  [SkillNames.JAVA]: {
    id: 26,
    name: "java",
    label: "Java",
    shortDescription: "Reliable Android core logic & object-oriented architecture.",
    color: "#f89820",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  [SkillNames.ANDROID]: {
    id: 27,
    name: "android",
    label: "Android",
    shortDescription: "Native mobile experiences built for speed & usability.",
    color: "#3ddc84",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
  },
};

export type Capability = {
  id: number;
  title: string;
  tag: string;
  description: string;
};

export const CAPABILITIES: Capability[] = [
  {
    id: 1,
    title: "Responsive Website Development",
    tag: "Web",
    description:
      "Fast, mobile-friendly websites crafted with clean semantic markup and fluid layouts that adapt seamlessly across every screen size.",
  },
  {
    id: 2,
    title: "Modern UI/UX Design",
    tag: "Design",
    description:
      "Intuitive user journeys, refined dark & light interfaces, micro-interactions, and attractive visual hierarchy built for real users.",
  },
  {
    id: 3,
    title: "Android Application Development",
    tag: "Mobile",
    description:
      "Powerful native Android applications designed with smooth navigation, responsive screens, and reliable offline/online performance.",
  },
  {
    id: 4,
    title: "HTML, CSS & JavaScript",
    tag: "Frontend",
    description:
      "Strong web fundamentals paired with React, Next.js, TypeScript, and Tailwind CSS for interactive, modern browser experiences.",
  },
  {
    id: 5,
    title: "Kotlin & Java Development",
    tag: "Android",
    description:
      "Clean, maintainable native Android codebases written in Kotlin and Java with structured architecture and smooth lifecycle handling.",
  },
  {
    id: 6,
    title: "Firebase Integration",
    tag: "Cloud",
    description:
      "Authentication, Cloud Firestore, real-time database updates, and cloud storage connected seamlessly to Web and Android apps.",
  },
  {
    id: 7,
    title: "API Integration & Backend Connectivity",
    tag: "APIs",
    description:
      "Connecting apps with RESTful APIs, JSON data pipelines, and backend services for dynamic, real-time functionality.",
  },
  {
    id: 8,
    title: "App Testing, Debugging & Optimization",
    tag: "Quality",
    description:
      "Thorough bug fixing, performance profiling, memory optimization, and UI polish to deliver stable, fast digital products.",
  },
];

export type Experience = {
  id: number;
  startDate: string;
  endDate: string;
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    startDate: "2024",
    endDate: "Present",
    title: "Web & Android Developer",
    company: "Nilesh Dev · Freelance & Independent Projects",
    description: [
      "Building responsive websites and modern native Android applications focused on performance, functionality, and attractive UI.",
      "Integrating Firebase Authentication, Cloud Firestore, and REST APIs for real-time data and seamless backend connectivity.",
      "Helping individuals and businesses establish their digital presence through creative and reliable development solutions.",
    ],
    skills: [
      SkillNames.KOTLIN,
      SkillNames.JAVA,
      SkillNames.ANDROID,
      SkillNames.FIREBASE,
      SkillNames.REACT,
      SkillNames.NEXTJS,
    ],
  },
  {
    id: 2,
    startDate: "2023",
    endDate: "Present",
    title: "Android Application Specialist",
    company: "Native Mobile Engineering (Kotlin & Java)",
    description: [
      "Designed and developed native Android apps like VYBORA Music with modern UI, smooth audio playback, and clean navigation.",
      "Handled end-to-end app testing, debugging, and performance optimization for smooth experiences across Android devices.",
      "Connected Android clients with cloud databases and external APIs for trending feeds and personalized user content.",
    ],
    skills: [
      SkillNames.ANDROID,
      SkillNames.KOTLIN,
      SkillNames.JAVA,
      SkillNames.FIREBASE,
      SkillNames.GIT,
    ],
  },
  {
    id: 3,
    startDate: "2022",
    endDate: "Present",
    title: "Frontend & UI/UX Web Developer",
    company: "Responsive Web & Interactive Experiences",
    description: [
      "Crafted responsive web platforms such as BookBee using HTML, CSS, JavaScript, React, Tailwind CSS, and Firebase.",
      "Built interactive 3D and motion-driven personal portfolios using Three.js, GSAP, Framer Motion, and Next.js.",
      "Focused on practical projects, continuous learning of new technologies, and delivering clean user experiences.",
    ],
    skills: [
      SkillNames.HTML,
      SkillNames.CSS,
      SkillNames.JS,
      SkillNames.TS,
      SkillNames.TAILWIND,
      SkillNames.GITHUB,
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Proceed with sunglasses.",
    "Flipping the switch to light mode — hope your eyes are ready!",
  ],
  dark: [
    "Welcome back to the dark side — clean UI looks best in space.",
    "Dark mode activated! Smooth gradients and neon highlights restored.",
    "Dark mode on! Built for comfortable late-night coding.",
  ],
};
