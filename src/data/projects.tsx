import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { FaJava } from "react-icons/fa6";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiAndroid,
  SiCss3,
  SiFirebase,
  SiHtml5,
  SiJavascript,
  SiKotlin,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
import { assetUrl } from "@/lib/utils";

const BASE_PATH = assetUrl("/assets/projects-screenshots");

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      <Link
        className="font-mono underline flex gap-2"
        rel="noopener"
        target="_new"
        href={live}
      >
        <Button variant={"default"} size={"sm"}>
          Visit Project
          <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"outline"} size={"sm"}>
            GitHub
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  html: {
    title: "HTML5",
    bg: "black",
    fg: "white",
    icon: <SiHtml5 />,
  },
  css: {
    title: "CSS3",
    bg: "black",
    fg: "white",
    icon: <SiCss3 />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  react: {
    title: "React",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  tailwind: {
    title: "Tailwind CSS",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "white",
    icon: <SiFirebase />,
  },
  kotlin: {
    title: "Kotlin",
    bg: "black",
    fg: "white",
    icon: <SiKotlin />,
  },
  java: {
    title: "Java",
    bg: "black",
    fg: "white",
    icon: <FaJava />,
  },
  android: {
    title: "Android",
    bg: "black",
    fg: "white",
    icon: <SiAndroid />,
  },
  spline: {
    title: "Spline & Three.js",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  framerMotion: {
    title: "Framer Motion",
    bg: "black",
    fg: "white",
    icon: <TbBrandFramerMotion />,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  shortDesc: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "bookbee",
    category: "Website Project",
    title: "BookBee — Discover Your Next Book",
    shortDesc:
      "Full-stack responsive book discovery platform with clean UI, fast search, and Firebase integration.",
    src: `${BASE_PATH}/bookbee/landing.png`,
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.react,
      ],
      backend: [PROJECT_SKILLS.firebase, PROJECT_SKILLS.node],
    },
    live: "https://t.me/Developereeu",
    github: "https://github.com/nilesshkumarnayak-bot",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Read · Learn · Grow — Book Discovery Web Platform
          </TypographyP>
          <TypographyP className="font-mono">
            BookBee is a responsive website crafted by Nilesh Kumar Nayak to
            help readers discover, browse, and explore trending and curated books
            with an attractive dark editorial UI and smooth user experience.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <ul className="list-disc ml-6 font-mono space-y-2 mb-6">
            <li>Responsive desktop and mobile layout with clean visual hierarchy.</li>
            <li>Built with HTML5, CSS3, JavaScript, and React components.</li>
            <li>Firebase integration for real-time catalog and backend connectivity.</li>
          </ul>
          <SlideShow images={[`${BASE_PATH}/bookbee/landing.png`]} />
        </div>
      );
    },
  },
  {
    id: "vybora",
    category: "Native Android App",
    title: "VYBORA — Music Without Limits",
    shortDesc:
      "Modern native Android music app built with Kotlin, Java, and Firebase for smooth audio streaming.",
    src: `${BASE_PATH}/vybora/landing.png`,
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.kotlin,
        PROJECT_SKILLS.java,
        PROJECT_SKILLS.android,
      ],
      backend: [PROJECT_SKILLS.firebase],
    },
    live: "https://github.com/nilesshkumarnayak-bot/VYBORA-Music",
    github: "https://github.com/nilesshkumarnayak-bot/VYBORA-Music",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Native Android Music Experience — Kotlin · Java · Firebase
          </TypographyP>
          <TypographyP className="font-mono">
            VYBORA is a native Android music streaming application developed by
            Nilesh Kumar Nayak, designed around a sleek dark UI, trending
            tracks discovery, personalized recommendations, and fast playback
            performance.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Core Features</TypographyH3>
          <ul className="list-disc ml-6 font-mono space-y-2 mb-6">
            <li>Modern Android UI with smooth transitions and mini-player controls.</li>
            <li>Kotlin &amp; Java architecture optimized for speed and stability.</li>
            <li>Firebase authentication, playlists, and API backend connectivity.</li>
          </ul>
          <SlideShow images={[`${BASE_PATH}/vybora/landing.png`]} />
        </div>
      );
    },
  },
  {
    id: "nilesh-3d-portfolio",
    category: "Interactive 3D Web",
    title: "Nilesh Dev — 3D Particle Portfolio",
    shortDesc:
      "Live interactive WebGL portfolio with 3D particle morphing, constellation projects, and GSAP motion.",
    src: `${BASE_PATH}/portfolio/landing.png`,
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.spline,
        PROJECT_SKILLS.framerMotion,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [],
    },
    live: "https://nilesshkumarnayak-bot.github.io/",
    github: "https://github.com/nilesshkumarnayak-bot/nilesshkumarnayak-bot.github.io",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Turning Ideas Into Reality — Interactive 3D Web Experience
          </TypographyP>
          <TypographyP className="font-mono">
            A live interactive 3D developer portfolio hosted on GitHub Pages,
            combining WebGL particle morphing, custom GLSL shaders, interactive
            project constellations, and smooth scroll storytelling.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/portfolio/landing.png`]} />
        </div>
      );
    },
  },
  {
    id: "nilesh-dev-studio",
    category: "Web & Android Studio",
    title: "Nilesh Dev — Digital Solutions",
    shortDesc:
      "Custom web and Android app engineering for individuals and businesses with end-to-end support.",
    src: `${BASE_PATH}/nileshdev/landing.png`,
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.android,
      ],
      backend: [PROJECT_SKILLS.firebase, PROJECT_SKILLS.node],
    },
    live: "https://t.me/Developereeu",
    github: "https://github.com/nilesshkumarnayak-bot",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Dream · Code · Create — Freelance &amp; Product Development
          </TypographyP>
          <TypographyP className="font-mono">
            Helping individuals and businesses build their digital presence
            through responsive websites, modern UI/UX design, native Android
            applications, and reliable API &amp; Firebase integrations.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/nileshdev/landing.png`]} />
        </div>
      );
    },
  },
  {
    id: "ui-ux-engineering",
    category: "UI/UX & Frontend",
    title: "Responsive UI/UX & Interactive Design",
    shortDesc:
      "Clean interfaces, smooth animations, and accessible web & mobile experiences built for usability.",
    src: assetUrl("/assets/me.jpg"),
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.framerMotion,
      ],
      backend: [],
    },
    live: "https://t.me/Developereeu",
    github: "https://github.com/nilesshkumarnayak-bot",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Clean UI Designs &amp; Smooth User Experiences
          </TypographyP>
          <TypographyP className="font-mono">
            Focused on intuitive user journeys, modern typography, micro-interactions,
            and responsive layouts that look crisp across phones, tablets, and
            desktop monitors.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/portfolio/landing.png`]} />
        </div>
      );
    },
  },
  {
    id: "api-firebase-systems",
    category: "Cloud & APIs",
    title: "Firebase & REST API Connectivity",
    shortDesc:
      "Real-time cloud sync, authentication, API integration, and app testing & optimization.",
    src: `${BASE_PATH}/nileshdev/landing.png`,
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.kotlin, PROJECT_SKILLS.react, PROJECT_SKILLS.ts],
      backend: [PROJECT_SKILLS.firebase, PROJECT_SKILLS.node],
    },
    live: "mailto:nilesshkumarnayak@gmail.com",
    github: "https://github.com/nilesshkumarnayak-bot",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Reliable Backend Connectivity, Testing &amp; Optimization
          </TypographyP>
          <TypographyP className="font-mono">
            Connecting web and Android applications with Firebase Authentication,
            Cloud Firestore, and structured REST APIs — backed by thorough
            testing, debugging, and performance tuning.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/vybora/landing.png`]} />
        </div>
      );
    },
  },
];

export default projects;
