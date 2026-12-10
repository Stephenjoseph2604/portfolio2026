/* ═══════════════════════════════════════════════════════════════════════════
   PORTFOLIO CONTENT — the only file you need to edit
   ───────────────────────────────────────────────────────────────────────────
   Every word, link, number and image on the site comes from this file.
   Layout, colours and animation live in the components and index.css.

   How to edit
   • Text      → change the string.
   • Emphasis  → wrap words in asterisks: "Services & *expertise*".
                 In headings they turn italic + brass; in paragraphs they get
                 a soft highlighter.
   • Images    → drop the file in src/assets, import it below, use the name.
   • Lists     → add or remove items freely; the layout adapts.
   • Links     → `to: "/contact"` for pages on this site,
                 `href: "https://…"` for anything external.
   • Theme     → colours live in src/index.css (":root" = light, dark below).
═══════════════════════════════════════════════════════════════════════════ */

/* ── Images: brand & portraits ──────────────────────────────────────────── */
import logoImage from "/sjlogo.png";
import portraitStudio from "./assets/training/prof.webp";
import portraitAbout from "./assets/logo/sj2.webp";
import classroomPhoto from "./assets/training/t29.webp";

/* ── Images: training / gallery ─────────────────────────────────────────── */
import t1 from "./assets/training/t1.webp";
import t2 from "./assets/training/t2.webp";
import t3 from "./assets/training/t3.webp";
import t4 from "./assets/training/t4.webp";
import t7 from "./assets/training/t7.webp";
import t10 from "./assets/training/t10.webp";
import t11 from "./assets/training/t11.webp";
import t12 from "./assets/training/t12.webp";
import t16 from "./assets/training/t16.webp";
import t19 from "./assets/training/t19.webp";
import t22 from "./assets/training/t22.webp";
import t24 from "./assets/training/t24.webp";
import t25 from "./assets/training/t25.webp";
import t28 from "./assets/training/t28.webp";
import t29 from "./assets/training/t29.webp";
import t34 from "./assets/training/t34.jpg";
import t35 from "./assets/training/t35.png";
import t36 from "./assets/training/t36.jpg";
import t37 from "./assets/training/t37.jpg";
import t38 from "./assets/training/t38.jpg";
import t43 from "./assets/training/t43.jpg";
import t44 from "./assets/training/t44.jpg";
import t46 from "./assets/training/t46.jpg";
import t47 from "./assets/training/t47.jpg";
import t48 from "./assets/training/t48.jpg";
import t49 from "./assets/training/t49.jpg";
import t50 from "./assets/training/t50.jpg";
import t52 from "./assets/training/t52.webp";
import t53 from "./assets/training/t53.jpg";
import t54 from "./assets/training/t54.jpg";
import t56 from "./assets/training/t56.jpg";
import t57 from "./assets/training/t57.jpg";

import a1 from "./assets/certificate/a1.jpg";
import a2 from "./assets/certificate/a2.jpg";
import a3 from "./assets/certificate/a3.jpg";
import a4 from "./assets/certificate/a4.jpg";
import a5 from "./assets/certificate/a5.png";
import a6 from "./assets/certificate/a6.jpg";
import a7 from "./assets/certificate/a7.jpg";
import a9 from "./assets/certificate/a9.jpg";
import a10 from "./assets/certificate/a10.png";

import c1 from "./assets/certificate/c1.jpg";
import c2 from "./assets/certificate/c2.jpg";
import c4 from "./assets/certificate/c1.jpg";
import c5 from "./assets/certificate/c5.jpg";
import c6 from "./assets/certificate/c6.jpg";


import imgStudentDash from "./assets/projects/student6.webp";


import x360_1 from "./assets/projects/x360/x360-1.png";
import x360_2 from "./assets/projects/x360/x360-2.png";
import x360_3 from "./assets/projects/x360/x360-3.png";
import x360_4 from "./assets/projects/x360/x360-4.png";
import x360_5 from "./assets/projects/x360/x360-5.png";

import crm_1 from "./assets/projects/crm/crm-1.png";
import crm_2 from "./assets/projects/crm/crm-2.png";
import crm_3 from "./assets/projects/crm/crm-3.png";
import crm_4 from "./assets/projects/crm/crm-4.png";
import crm_5 from "./assets/projects/crm/crm-5.png";

import mcq_1 from "./assets/projects/mcq/mcq-1.png";
import mcq_2 from "./assets/projects/mcq/mcq-2.png";
import mcq_3 from "./assets/projects/mcq/mcq-3.png";
import mcq_4 from "./assets/projects/mcq/mcq-4.png";
import mcq_5 from "./assets/projects/mcq/mcq-5.webp";

import vv_1 from "./assets/projects/vv/vv-1.webp";
import vv_2 from "./assets/projects/vv/vv-2.png";
import vv_3 from "./assets/projects/vv/vv-3.png";
import vv_4 from "./assets/projects/vv/vv-4.png";

// for task -> task-1 to 7 in task folder
// for bill -> bill-1 to 5 in bill folder
// for chat -> chat-1 to 3 in chat folder
// for ecom -> ecom-1 to 5 in ecom folder
// for type -> type-1 to 3 in type folder
// for weather -> weather-1  in weather folder

import task_1 from "./assets/projects/task/task-1.png";
import task_2 from "./assets/projects/task/task-2.png";
import task_3 from "./assets/projects/task/task-3.png";
import task_4 from "./assets/projects/task/task-4.png";
import task_5 from "./assets/projects/task/task-5.png";
import task_6 from "./assets/projects/task/task-6.png";
import task_7 from "./assets/projects/task/task-7.png";

import bill_1 from "./assets/projects/bill/bill-1.png";
import bill_2 from "./assets/projects/bill/bill-2.png";
import bill_3 from "./assets/projects/bill/bill-3.png";
import bill_4 from "./assets/projects/bill/bill-4.png";
import bill_5 from "./assets/projects/bill/bill-5.png";

import ecom_1 from "./assets/projects/ecom/ecom-1.png";
import ecom_2 from "./assets/projects/ecom/ecom-2.png";
import ecom_3 from "./assets/projects/ecom/ecom-3.png";
import ecom_4 from "./assets/projects/ecom/ecom-4.png";
import ecom_5 from "./assets/projects/ecom/ecom-5.png";

import chat_1 from "./assets/projects/chat/chat-1.png";
import chat_2 from "./assets/projects/chat/chat-2.png";
import chat_3 from "./assets/projects/chat/chat-3.png";

import weather_1 from "./assets/projects/weather/weather-1.png";

import type_1 from "./assets/projects/type/type-1.png";
import type_2 from "./assets/projects/type/type-2.png";
import type_3 from "./assets/projects/type/type-3.png";

import explain_1 from "./assets/projects/explain/explain-1.webp";
import explain_2 from "./assets/projects/explain/explain-2.webp";


import jp_1 from "./assets/projects/jp/jp-1.png";
import jp_2 from "./assets/projects/jp/jp-2.png";
import jp_3 from "./assets/projects/jp/jp-3.png";



/* ── Images: skill logos ────────────────────────────────────────────────── */
import reactLogo from "./assets/skills/react.png";
import reduxLogo from "./assets/skills/redux.png";
import androidLogo from "./assets/skills/android.png";
import cssLogo from "./assets/skills/css.png";
import htmlLogo from "./assets/skills/html.png";
import nodeLogo from "./assets/skills/node.png";
import dataLogo from "./assets/skills/data.png";
import expressLogo from "./assets/skills/express.png";
import eclipseLogo from "./assets/skills/eclipse.png";
import javaLogo from "./assets/skills/java.png";
import tailwindLogo from "./assets/skills/tailwind.png";
import jwtLogo from "./assets/skills/jwt.png";
import jsLogo from "./assets/skills/js.png";
import tsLogo from "./assets/skills/ts.png";
import sbLogo from "./assets/skills/sb.png";
import pyLogo from "./assets/skills/py.png";
import clLogo from "./assets/skills/cl.png";
import apiLogo from "./assets/skills/api.png";
import antigravityLogo from "./assets/skills/antigravity.png";
import ktLogo from "./assets/skills/kt.png";
import intellijLogo from "./assets/skills/intellij.png";
import mysqlLogo from "./assets/skills/mysql.png";
import postmanLogo from "./assets/skills/postman.png";
import mongoLogo from "./assets/skills/mongo.png";
import springLogo from "./assets/skills/spring.png";
import securityLogo from "./assets/skills/security.png";
import springbootLogo from "./assets/skills/springboot.png";
import vsLogo from "./assets/skills/vs.png";
import git from "./assets/skills/git.png";
import github from "./assets/skills/github.png";
import chatgpt from "./assets/skills/chatgpt.png";
import perplexity from "./assets/skills/perplexity.png";
import gemini from "./assets/skills/gemini.png";
import milesweb from "./assets/skills/milesweb.png";
import netlify from "./assets/skills/netlify.png";
import render from "./assets/skills/render.png";
import godaddy from "./assets/skills/godaddy.png";

/* ── Images: certificates & hobbies ─────────────────────────────────────── */
import certImage from "./assets/certificate/cert1.webp";
import hobbyChess from "./assets/hobbies/chess.webp";
import hobbyCube from "./assets/hobbies/cube.webp";
import hobbyKeys from "./assets/hobbies/keys.webp";

/* ═══════════════════════════════════════════════════════════════════════════
   1. WHO YOU ARE — reused across the whole site
═══════════════════════════════════════════════════════════════════════════ */
export const SITE = {
  firstName: "Stephen",
  lastName: "Joseph M",
  fullName: "Stephen Joseph M",
  legalName: "Stephenjoseph M", // © line in the footer
  initials: "SJ",
  logo: logoImage,
  role: "Full-stack developer & corporate trainer",
  roleShort: "Full Stack · Trainer",
  location: "Coimbatore, Tamil Nadu",
  locationShort: "Coimbatore, IN",
  timeZone: "Asia/Kolkata", // drives the live clock
  timeZoneLabel: "IST",
  email: "sj9824384@gmail.com",
  phone: "+91 9087 608 722",
  phoneHref: "tel:+919087608722",
  cvUrl: "/cv.pdf", // put the PDF in /public
  available: true, // false hides the availability dot
  availability: "Available for projects & training",
  builtWith: "Built with React & Tailwind",
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Stephenjoseph2604" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/stephenjosephm2604/",
  },
  // { label: "Twitter",   href: "https://twitter.com/stephenjosephm" },
];

export const PLATFORMS = [
  { label: "LeetCode", href: "https://leetcode.com/u/Stephenjoseph/" },
  { label: "HackerRank", href: "https://www.hackerrank.com/profile/sj9824384" },
  { label: "GitHub", href: "https://github.com/Stephenjoseph2604" },
];

/* ═══════════════════════════════════════════════════════════════════════════
   2. NAVIGATION
═══════════════════════════════════════════════════════════════════════════ */
export const NAV = {
  links: [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Portfolio", to: "/portfolio" },
    { label: "Others", to: "/others" },
    { label: "Contact", to: "/contact" },
  ],
  cta: { label: "Get in touch", to: "/contact" },
  themeLabel: "Theme",
};

/* ═══════════════════════════════════════════════════════════════════════════
   3. HOME — HERO
═══════════════════════════════════════════════════════════════════════════ */
export const HERO = {
  eyebrow: "Full-stack developer & corporate trainer",
  tagline:
    "Engineering *production-ready* software — and training the developers who build it.",
  bio: "I build *scalable full-stack applications* and empower teams through hands-on corporate training in modern web technologies, clean architecture, and real-world delivery.",
  ctaPrimary: { label: "Let's work together", to: "/contact" },
  ctaSecondary: { label: "Download CV", href: "/cv.pdf" },
  // The brass seal on the portrait + the highlighted first stat
  experience: {
    value: "2+",
    unit: "Years",
    label: "Years of experience",
    note: "Building software & training developers",
    ring: "Years of experience • Developer • Trainer • ",
  },
  stats: [
    { value: "2000+", label: "Students trained" },
    { value: "10+", label: "Projects shipped" },
  ],
  stackLabel: "Core stack",
  stack: [
    "Java",
    "Spring Boot",
    "Java Script",
    "React",
    "Node.js",
    "MySQL",
    "MongoDB",
    "Kotlin",
    "Type Script",
    "Python",
  ],
  portrait: {
    src: portraitStudio,
    alt: "Portrait of Stephen Joseph",
    caption: " Developer",
  },
  inset: {
    src: classroomPhoto,
    alt: "Stephen Joseph leading a classroom session",
    caption: " Trainer",
  },
  scrollHint: "Scroll to explore",
};

/* ═══════════════════════════════════════════════════════════════════════════
   4. HOME — TOOLKIT MARQUEE
═══════════════════════════════════════════════════════════════════════════ */
export const TOOLKIT = {
  label: "Technologies I work with",
  items: [
    "React",
    "JavaScript",
    "Java",
    "Spring Boot",
    "Node.js",
    "MongoDB",
    "MySQL",
    "Supabase",
    "Tailwind CSS",
    "Redux",
    "Express.js",
    "JWT",
    "Kotlin",
    "Android",
  ],
};

/* ═══════════════════════════════════════════════════════════════════════════
   4b. HOME — TRAINING IMPACT (the band right under the hero)
   Built to look strong even with only a couple of institutions:
   a real classroom photo + impact numbers + "Trusted by" + a short quote.
   • institutions: add as many as you have (1–6 look good). `logo` is
     optional — import an image at the top of this file and set `logo: kitLogo`.
   • metrics: replace the sample numbers with your real ones.
═══════════════════════════════════════════════════════════════════════════ */
export const TRAINED_AT = {
  label: "Training impact",
  action: { label: "See the training gallery", to: "/portfolio#training" },
  photo: {
    src: t10,
    alt: "Stephen Joseph with a batch of students at KIT-CBE",
    tag: "Live classroom",
    caption: "Full-stack workshop · KIT-CBE, Coimbatore",
  },
  metrics: [
    {
      value: "2000+",
      label: "Students trained",
      note: "Colleges & corporate batches",
    },
    { value: "50+", label: "Workshops delivered", note: "On-site and online" },
    {
      value: "6",
      label: "Training programs",
      note: "Java, MERN, Python & more",
    },
    { value: "5★", label: "Trainee feedback", note: "Average session rating" },
  ],
  trustedLabel: "Trusted by",
  institutions: [
    { name: "KIT-CBE", note: "College training", logo: null },
    { name: "Xplore IT Corp", note: "Corporate trainer", logo: null },
  ],
  more: "Plus independent batches for students and working professionals.",
  quote: {
    text: "Students gained real confidence in building complete applications.",
    author: "HOD",
    role: "Head of Department, KIT-CBE",
  },
};

/* ═══════════════════════════════════════════════════════════════════════════
   4c. HOME — PROJECT IMPACT (second band, photo on the right)
   Same layout as the training band. `clients` works like `institutions`.
   photo.position: which part of the image stays visible, e.g. "left top", "center".
═══════════════════════════════════════════════════════════════════════════ */
export const PROJECT_IMPACT = {
  label: "Project impact",
  action: { label: "View all projects", to: "/portfolio" },
  photo: {
    src: x360_1,
    alt: "Xamify CRM dashboard built by Stephen Joseph",
    tag: "Live product",
    caption: "Xamify CRM · Enterprise dashboard",
    position: "left top", // which part of the image stays in view (CSS object-position)
  },
  metrics: [
    {
      value: "10+",
      label: "Projects shipped",
      note: "Web apps, dashboards & platforms",
    },
    {
      value: "22+",
      label: "Technologies",
      note: "Java, React, Node.js & more",
    },
    { value: "99%", label: "Uptime", note: "Across production systems" },
    {
      value: "Zero",
      label: "Security breaches",
      note: "JWT, RBAC & hardened APIs",
    },
  ],
  trustedLabel: "Built for",
  clients: [
    { name: "Xplore IT Corp", note: "CRM dashboard", logo: null },
    { name: "Xplore Intellects", note: "Web applications", logo: null },
  ],
  more: "Plus learning platforms and internal tools for training institutes.",
  quote: {
    text: "The system is secure, scalable, and performs flawlessly in production.",
    author: "Mr. Aravindh",
    role: "Chief Financial Officer, Xplore IT Corp",
  },
};

/* ═══════════════════════════════════════════════════════════════════════════
   5. HOME — SERVICES
═══════════════════════════════════════════════════════════════════════════ */
export const SERVICES = {
  eyebrow: "What I do",
  title: "Services & *expertise*",
  intro:
    "End-to-end software solutions and industry-focused training. *Built for production*, designed to last.",
  items: [
    {
      title: "Enterprise Application Development",
      description:
        "End-to-end development of secure, scalable enterprise systems using Spring Boot, microservices, RESTful APIs, authentication, and deep database integration.",
      tags: ["Spring Boot", "Microservices", "REST APIs", "JWT"],
      stats: [
        { value: "10+", label: "Systems built" },
        { value: "99%", label: "Uptime" },
      ],
    },
    {
      title: "Modern Web Application Development",
      description:
        "Dynamic, high-performance web applications built with React.js and the MERN stack using modular architecture and fully reusable component systems.",
      tags: ["React.js", "Node.js", "MongoDB", "MERN"],
      stats: [
        { value: "15+", label: "Apps shipped" },
        { value: "React", label: "Primary stack" },
      ],
    },
    {
      title: "API Security & Architecture",
      description:
        "JWT authentication, role-based access control, Redis-based token management, and clean backend architecture designed for hardened, production-ready systems.",
      tags: ["JWT", "Redis", "RBAC", "OAuth2"],
      stats: [
        { value: "Zero", label: "Breaches" },
        { value: "RBAC", label: "Auth model" },
      ],
    },
    {
      title: "Technical Training & Curriculum Design",
      description:
        "Industry-oriented training programs and developer mentorship across full-stack development, database design, and real-world project implementation.",
      tags: ["Java", "Full-Stack", "Mentorship", "Curriculum"],
      stats: [
        { value: "200+", label: "Trained" },
        { value: "5★", label: "Rating" },
      ],
    },
  ],
};

/* ═══════════════════════════════════════════════════════════════════════════
   5b. HOME — TRAINING PROGRAMS
   `id` goes in the booking link (/contact?program=id) — keep it lowercase
   with dashes and unique. "Book a workshop" opens the contact form with
   the program's name, duration and format already filled in.
═══════════════════════════════════════════════════════════════════════════ */
export const PROGRAMS = {
  eyebrow: "Training programs",
  title: "Programs I *teach*",
  intro:
    "Hands-on, project-based training for colleges and corporate teams. Every program can be tailored in *length, depth and format*.",
  bookLabel: "Book a workshop",
  nextLabel: "Next",
  labels: {
    duration: "Duration",
    format: "Format",
    level: "Level",
    audience: "Ideal for",
    tech: "Technologies",
    syllabus: "Syllabus",
    outcome: "Outcome",
  },
  items: [
    {
      id: "java-full-stack",
      title: "Java Full Stack",
      tagline:
        "From Core Java to Spring Boot and React — build and ship a complete application.",
      duration: "60 days",
      format: "On-site · Online",
      level: "Beginner → Advanced",
      audience: "Final-year students, freshers, career switchers",
      tech: [
        "Java",
        "Spring Boot",
        "Hibernate / JPA",
        "MySQL",
        "React",
        "REST APIs",
        "Git",
      ],
      syllabus: [
        "Core Java, OOP & collections",
        "JDBC, SQL & MySQL database design",
        "Spring Boot, REST APIs & JPA",
        "Spring Security with JWT authentication",
        "React fundamentals, hooks & routing",
        "Capstone project, deployment & interview prep",
      ],
      outcome:
        "A deployed full-stack project with authentication and a production-style codebase.",
    },
    {
      id: "mern-stack",
      title: "MERN Stack",
      tagline:
        "MongoDB, Express, React and Node.js — modern JavaScript, end to end.",
      duration: "45 days",
      format: "On-site · Online",
      level: "Beginner → Intermediate",
      audience: "Students and web developers moving to full stack",
      tech: [
        "MongoDB",
        "Express.js",
        "React",
        "Node.js",
        "Redux",
        "JWT",
        "Tailwind CSS",
      ],
      syllabus: [
        "Modern JavaScript (ES6+) & async patterns",
        "Node.js & Express REST API design",
        "MongoDB data modelling with Mongoose",
        "React components, state & Redux",
        "Authentication, file uploads & payments",
        "Capstone project & cloud deployment",
      ],
      outcome:
        "A complete MERN application deployed to the cloud, ready for a portfolio.",
    },
    {
      id: "core-java",
      title: "Core Java & OOP",
      tagline:
        "Strong programming foundations with Java and object-oriented design.",
      duration: "30 days",
      format: "On-site · Online",
      level: "Beginner",
      audience: "First- and second-year students",
      tech: ["Java", "OOP", "Collections", "Exceptions", "Multithreading"],
      syllabus: [
        "Java syntax, data types & control flow",
        "Classes, objects, inheritance & polymorphism",
        "Collections framework & generics",
        "Exception handling & file I/O",
        "Multithreading basics & Java 8+ streams",
        "Mini projects & coding assessments",
      ],
      outcome: "Confidence to write clean Java code and tackle coding rounds.",
    },
    {
      id: "python",
      title: "Python Programming",
      tagline:
        "Python from first principles to practical automation and web basics.",
      duration: "30 days",
      format: "On-site · Online",
      level: "Beginner → Intermediate",
      audience: "Students, analysts and non-CS graduates",
      tech: ["Python", "OOP", "File handling", "APIs", "Flask"],
      syllabus: [
        "Python basics, data types & functions",
        "Lists, dictionaries & comprehensions",
        "Object-oriented Python",
        "Files, modules & error handling",
        "Working with APIs & automation scripts",
        "Intro to Flask & a mini web project",
      ],
      outcome: "Practical Python skills with small real-world projects.",
    },
    {
      id: "web-development",
      title: "Web Development",
      tagline: "Responsive websites with HTML, CSS, JavaScript and React.",
      duration: "30 days",
      format: "On-site · Online",
      level: "Beginner",
      audience: "Beginners and design-minded students",
      tech: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "React", "Git"],
      syllabus: [
        "Semantic HTML & accessibility basics",
        "CSS layout — Flexbox, Grid & responsive design",
        "JavaScript fundamentals & the DOM",
        "Tailwind CSS & component design",
        "Introduction to React",
        "Portfolio website project & hosting",
      ],
      outcome: "A responsive, deployed personal website built from scratch.",
    },
    {
      id: "mysql",
      title: "MySQL & Database Design",
      tagline:
        "Design, query and optimise relational databases with confidence.",
      duration: "15 days",
      format: "On-site · Online",
      level: "Beginner → Intermediate",
      audience: "Developers and students working with data",
      tech: ["MySQL", "SQL", "ER modelling", "Normalisation", "Indexing"],
      syllabus: [
        "Relational concepts & ER diagrams",
        "DDL, DML & constraints",
        "Joins, subqueries & aggregation",
        "Normalisation & schema design",
        "Indexes, views & stored procedures",
        "Query optimisation & a case-study schema",
      ],
      outcome: "The ability to design a clean schema and write efficient SQL.",
    },
  ],
};

/* ═══════════════════════════════════════════════════════════════════════════
   6. HOME — SELECTED WORK
   Picks projects from the Portfolio list (section 9) by slug.
   The first one is shown large; the rest sit two per row.
═══════════════════════════════════════════════════════════════════════════ */
export const SELECTED_WORK = {
  eyebrow: "Selected work",
  title: "Built for *production*",
  intro:
    "A few projects I'm proud of — real systems, real users, real constraints.",
  action: { label: "View all projects", to: "/portfolio" },
  viewLabel: "View project", // text in the hover pill
  // Slugs from PORTFOLIO.projects (section 9). The first one is shown large.
  featured: ["xamify-crm", "skillbridge", "developer-portfolio"],
};

/* ═══════════════════════════════════════════════════════════════════════════
   7. ABOUT PAGE
═══════════════════════════════════════════════════════════════════════════ */
export const ABOUT = {
  eyebrow: "About me",
  title: "Hi, I'm Stephen *Joseph*.",
  photo: {
    src: portraitAbout,
    alt: "Stephen Joseph",
    caption: "Based in Coimbatore, India",
  },
  lead: "An experienced *Full Stack Developer* and *Corporate Trainer* passionate about building scalable, secure, and real-world software solutions.",
  paragraphs: [
    "I specialise in *Java Full Stack* and *MERN Stack* development, with strong expertise in databases, RESTful APIs, and modern frameworks.",
    "Hands-on experience managing the complete application lifecycle — from requirement analysis and system design to development, testing, deployment, and production support.",
    "Deeply involved in corporate training and academic mentoring. Conducted programs in colleges and institutions, mentoring *2000+ students* through industry-ready projects.",
    "Currently expanding into *AI-driven development*, integrating intelligent solutions into modern software systems.",
  ],
  quote:
    "I believe in continuous learning, clean architecture, and empowering others through knowledge — whether through code or the classroom.",
  stats: [
    { value: "2000+", label: "Trainees" },
    { value: "10+", label: "Projects" },
    { value: "3+", label: "Years XP" },
  ],
  ctaPrimary: { label: "Get in touch", to: "/contact" },
  ctaSecondary: { label: "See my work", to: "/portfolio" },
};

/* ═══════════════════════════════════════════════════════════════════════════
   8. ABOUT PAGE — TESTIMONIALS
   `link` is optional (e.g. a Google review URL). Leave "" to hide it.
═══════════════════════════════════════════════════════════════════════════ */
export const TESTIMONIALS = {
  eyebrow: "Reviews",
  title: "What students *say*",
  intro:
    "Real Google reviews from students I've trained, plus feedback from college faculty.",
  autoplaySeconds: 12,
  items: [
    {
      quote:
        "Mr. Stephen Joseph M is one of the best trainers I’ve ever met in my learning journey. I completed my Java Full Stack Development course at Xplore IT, and he taught me everything — from the basic to the advanced level in a very clear and effective way. When I joined, I was a complete beginner and knew nothing about Java or full stack development. But step by step, Stephen Sir helped me understand every concept deeply. His teaching style is interactive, practical, and easy to follow, even for difficult topics. He gives his 100% effort in every class and truly cares about each students progress. Beyond technical skills, he also guided us on how to survive in the IT field, plan our careers, and stay confident about the future. Learning from Mr. Stephen Joseph M was truly one of the best experiences of my life. I am always be grateful for his excellent teaching, guidance, and motivation 🙏 Thank you so much, Sir...",
      author: "Kannan",
      role: "Student · Google review",
      company: "Xplore IT Corp",
      tag: "Java Full Stack",
      link: "https://share.google/eY1cv3oOzliVweXXf",
    },
    {
      quote:
        "I had a great learning experience at Xplore IT Corp. The environment was really good, and the teachers were very friendly and supportive throughout the course. My trainer, Sir Stephen Joseph , was excellent at teaching Java — he always encouraged me to learn and was ready to help anytime he saw my efforts to improve. The placement training conducted there was also very useful, and we even got to work on projects guided by the teachers, which helped us gain real-time practical experience. Overall, it was a great place to learn and grow!",
      author: "Kishore S",
      role: "Student · Google review",
      company: "Xplore IT Corp",
      tag: "Java & placement training",
      link: "https://share.google/11pDuPSaAb6wvxQvZ",
    },
    {
      quote:
        "I recently completed the Java Full Stack Development course at XploreIT Corp in Coimbatore. The course was well-organized and covered important front-end and back-end technologies like Core Java, Spring Boot, HTML, CSS, JavaScript, React, and MySQL. It offered a good mix of theory and practical sessions, which helped me gain a strong understanding of full stack development. I would like to thank our trainer, Stephen Joseph. He has a great knowledge of the subject and explained difficult topics in a simple and clear way. He was always ready to help and often used real-life examples to make the concepts easier to understand.",
      author: "Siva Manikandan M",
      role: "Student · Google review",
      company: "Xplore IT Corp",
      tag: "Java Full Stack",
      link: "https://share.google/6SozqdOSZYLU0K4nt",
    },
    {
      quote:
        "Great Training institute.I have done Java Full Stack Development end of training I'm able to create a web application by own . Thanks for Xplore IT and Stephen Joseph Sir♥️📈",
      author: "Jegan B",
      role: "Student · Google review",
      company: "Xplore IT Corp",
      tag: "Java Full Stack",
      link: "https://share.google/ozuaUrDJj1eYJSPva",
    },
    {
      quote:
        "The session was very useful. The MERN stack training was hands-on and highly practical for our students.",
      author: "Head of Department",
      role: "HOD",
      company: "KIT-CBE",
      tag: "MERN Stack training",
      link: "",
    },
  ],
};

/* ═══════════════════════════════════════════════════════════════════════════
   9. PORTFOLIO PAGE — ALL PROJECTS (+ each project's detail page)
   Every project gets its own page at /portfolio/<slug>.
   Only `slug`, `title`, `category` and `cover` are required — every other
   field is optional, and any section you leave out simply isn't shown.

   • slug         the URL name: lowercase-with-dashes, unique
   • category     must match one of `filters` (except "All")
   • type         one-line description shown under the title
   • links        { live: "https://…", github: "https://…" } — "" hides a button
   • stack        technologies used (shown as tags)
   • overview / challenge / solution   paragraphs; *word* adds a highlight
   • features     bullet list
   • results      big numbers: [{ value: "40%", label: "Faster" }]
   • screenshots  gallery — import images at the top of this file:
                  [{ src: myImage, caption: "Admin dashboard" }]
                  Visitors can click a screenshot to view it full size.
═══════════════════════════════════════════════════════════════════════════ */
export const PORTFOLIO = {
  eyebrow: "Portfolio",
  title: "Things I've *built*",
  intro:
    "Explore my latest projects and see how I've helped businesses transform their digital presence and achieve ambitious goals.",
  stats: [
    { value: "13", label: "Projects" },
    { value: "4", label: "Categories" },
    { value: "2+", label: "Years" },
  ],
  filters: ["All", "Full Stack", "EdTech", "Web Apps", "Websites & Tools"],
  emptyText: "No projects in this category yet.",
  viewLabel: "View project",

  // Labels used on every project detail page
  detail: {
    back: "All projects",
    eyebrow: "Case study",
    meta: {
      type: "Type",
      year: "Year",
      role: "Role",
      client: "Client",
      duration: "Duration",
      status: "Status",
    },
    sections: {
      overview: "Overview",
      challenge: "The challenge",
      solution: "The solution",
      features: "Key features",
      stack: "Tech stack",
      results: "Results",
      screenshots: "Screenshots",
    },
    live: "Visit live site",
    github: "View source",
    prev: "Previous project",
    next: "Next project",
    contact: {
      text: "Want something like this built — or taught to your team?",
      label: "Start a conversation",
      to: "/contact",
    },
    notFound: {
      title: "This project *doesn't exist*.",
      text: "It may have been renamed or removed.",
      label: "See all projects",
    },
  },

  projects: [
    {
      slug: "unified-field-crm",
      title: "Unified Field CRM",
      type: "Multi-platform enterprise CRM",
      category: "Full Stack",
      year: "2026",
      status: "Live",
      cover: crm_1,
      summary:
        "One enterprise application that replaces three separate tools: employee tracking, customer management and accounting, with GPS attendance, quotations, invoicing and finance built in.",
      links: { live: "", github: "" },
      stack: [
        "React",
        "Node.js",
        "Express",
        "MySQL",
        "GPS & Maps API",
        "MilesWeb",
      ],
      overview:
        "A client was running its business across *three disconnected platforms*: Trackolap for employee attendance and tracking, Odoo for customers, and Tally for financial work. I brought all of it into a *single enterprise application* with one login, one database and one dashboard.",
      challenge:
        "Attendance and field tracking lived in Trackolap, customer records in Odoo, and accounts in Tally. Staff switched between tools all day, data was duplicated, and management had no single view of field activity, enquiries, quotations and revenue.",
      solution:
        "Built a unified React and Node.js platform on MySQL that brings the three systems' workflows into one app. It adds GPS-based login and logout, live field-visit tracking, enquiry-to-quotation-to-invoice flow, and financial management, and it is hosted on MilesWeb.",
      features: [
        "GPS-based employee login and logout with location capture",
        "Field-visit tracking with GPS check-ins",
        "Attendance management for the whole workforce",
        "Customer and enquiry management",
        "Quotation creation and tracking",
        "Invoice generation",
        "Financial management in the same application",
        "Integrations with third-party services and libraries",
      ],
      results: [
        { value: "3→1", label: "Tools replaced" },
        { value: "GPS", label: "Live field tracking" },
        { value: "1", label: "Single login" },
      ],
      screenshots: [
        { src: crm_1, caption: "Dashboard" },
        { src: crm_2, caption: "Sales & Tracking" },
        { src: crm_3, caption: "Checkin & Location tracking" },
        { src: crm_4, caption: "Financial management" },
        { src: crm_5, caption: "Quotations & Invoices" },
      ],
    },
    {
      slug: "xplore-360",
      title: "Xplore 360",
      type: "CRM & institute management platform",
      category: "Full Stack",
      year: "2026",
      status: "Live",
      cover: x360_1,
      summary:
        "A complete CRM and institute management system covering leads, sales, students, batches, placements, finance and HR, replacing Excel sheets and paper records.",
      links: { live: "", github: "" },
      stack: [
        "React",
        "Node.js",
        "Express",
        "MySQL",
        "Email Integration",
        "MilesWeb",
      ],
      overview:
        "Xplore 360 runs an entire training institute from *one system*. Leads, sales, students, batches, staff and finances now live in a single platform, with analytics on every module.",
      challenge:
        "The institute tracked leads, students and sales in Excel sheets and hard copies. Information was scattered, hard to search and impossible to analyse, and there was no clear picture of revenue, attendance or placements.",
      solution:
        "Designed a role-based platform with a clean, modern UI and analytics in every module. Registrations trigger automatic emails with the student's details, invoices are generated in the system, and access is controlled by customised roles and permissions. Hosted on MilesWeb.",
      features: [
        "Lead management and sales analysis",
        "Student registration with automatic email confirmation",
        "Invoice generation and revenue management",
        "Institute and batch management",
        "Attendance and holiday management",
        "Placement management",
        "Customised roles and access control",
        "Finance management",
        "Employee and HR management",
        "Analytics and reports across every module",
      ],
      results: [
        { value: "Excel→App", label: "Paper to digital" },
        { value: "10+", label: "Modules in one app" },
        { value: "Custom", label: "Role-based access" },
      ],
      screenshots: [
        { src: x360_1, caption: "Admin dashboard" },
        { src: x360_2, caption: "Attendance management" },
        { src: x360_3, caption: "Finance management" },
        { src: x360_4, caption: "Lead management" },
        { src: x360_5, caption: "Holiday management" },
      ],
    },
    {
      slug: "xamify",
      title: "Xamify",
      type: "Online test & live quiz platform",
      category: "EdTech",
      year: "2026",
      status: "Live",
      cover: mcq_1,
      summary:
        "An enterprise platform for online tests with anti-cheat detection, plus live multi-team quiz games with real-time scoreboards.",
      links: { live: "", github: "" },
      stack: ["React", "Node.js", "Express", "MySQL", "WebSockets", "MilesWeb"],
      overview:
        "Xamify has two parts: a *secure online test engine* for colleges and companies, and a *live quiz game* where several teams play at once. Everything needed to run an assessment, from creating it to analysing results, is included.",
      challenge:
        "Running online tests fairly is hard: candidates switch tabs, resize windows or look things up. Organisers also needed engaging live quizzes and results they could analyse without manual work.",
      solution:
        "Added anti-cheat detection for tab switching and screen resizing, with the events recorded in reports. A WebSocket-based quiz engine lets multiple teams compete live with an instant scoreboard, and results export to Excel for easy analysis. Hosted on MilesWeb.",
      features: [
        "Online tests with timers and question navigation",
        "Anti-cheat detection: tab switching and screen resize",
        "Live quiz game for multiple teams at the same time",
        "Real-time scoreboards over WebSockets",
        "Report management and result analysis",
        "Excel report downloads",
        "Admin controls for quizzes, questions and students",
      ],
      results: [
        { value: "Live", label: "Multi-team quiz" },
        { value: "Real-time", label: "Scoreboards" },
        { value: "Excel", label: "Report export" },
      ],
      screenshots: [
        { src: mcq_1, caption: "Admin dashboard" },
        { src: mcq_2, caption: "Quiz Reports Management" },
        { src: mcq_3, caption: "Game management" },
        { src: mcq_4, caption: "Questions Management" },
        { src: mcq_5, caption: "Test with question navigator" },
      ],
    },

    {
      slug: "takly",
      title: "Takly",
      type: "Industry task management app",
      category: "Full Stack",
      year: "2026",
      status: "Live",
      cover: task_1,
      summary:
        "A task management app for industries: employees and departments, task tracking with drag and drop, reports and project-wide tracking with budgets.",
      links: { live: "", github: "" },
      stack: ["React", "Node.js", "Express", "MySQL", "JWT"],
      overview:
        "Takly gives industries *one place to plan, assign and track work*. Employees, departments, tasks and project budgets all live in a single app, so managers always know where every project stands.",
      challenge:
        "Teams were managing tasks across chats, sheets and memory. There was no clear view of who was working on what, how far a project had progressed, or whether it was staying within budget.",
      solution:
        "Built a role-based task platform with employee and department management, a drag-and-drop board for task status, and reporting that rolls up into an overall project view with budget tracking.",
      features: [
        "Employee and department management",
        "Task creation, assignment and status tracking",
        "Drag-and-drop task board",
        "Reports and analysis",
        "Overall project tracking with budgets",
      ],
      results: [
        { value: "Drag & Drop", label: "Status board" },
        { value: "Budget", label: "Project tracking" },
        { value: "Reports", label: "Built-in analysis" },
      ],
      screenshots: [
        { src: task_1, caption: "Dashboard" },
        { src: task_2, caption: "Employee management" },
        { src: task_3, caption: "Task board with drag and drop" },
        { src: task_4, caption: "Reports & analysis" },
        { src: task_5, caption: "Notifications" },
        { src: task_6, caption: "Task tracking" },
        { src: task_7, caption: "Project tracking & budgets" },
      ],
    },
    {
      slug: "enterprise-billing-system",
      title: "Enterprise Billing System",
      type: "Department store billing software",
      category: "Full Stack",
      year: "2025",
      status: "Live",
      cover: bill_1,
      summary:
        "A billing system for department stores with product management, receipt generation and email delivery of bills.",
      links: { live: "", github: "" },
      stack: ["React", "Node.js", "Express", "MySQL"],
      overview:
        "A billing application built for the *counter of a department store*. Staff add products to a bill, generate a receipt and email it to the customer, while product stock and details are managed in the same system.",
      features: [
        "Fast billing for department store counters",
        "Product management",
        "Receipt generation",
        "Send bills to customers by email",
      ],
      screenshots: [
        { src: bill_1, caption: "Dashboard" },
        { src: bill_2, caption: "Billing screen" },
        { src: bill_3, caption: "Product management" },
        { src: bill_4, caption: "Receipt generation" },
        { src: bill_5, caption: "Email bill to customer" },
      ],
    },
    {
      slug: "ecommerce-ui",
      title: "E-Commerce UI",
      type: "Clothing store storefront design",
      category: "Web Apps",
      year: "2025",
      cover: ecom_1,
      summary:
        "A modern, elegant e-commerce UI for a clothing shop: product listing with filters, product detail page, checkout and order placement.",
      links: { live: "", github: "" },
      stack: ["React", "Tailwind CSS"],
      overview:
        "A clean, professional storefront for a *clothing shop*, designed around how people actually shop: browse, filter, view, buy.",
      features: [
        "Products page with precise filters",
        "Detailed product view page",
        "Checkout flow",
        "Order placement page",
        "Modern, elegant and fully responsive design",
      ],
      screenshots: [
        { src: ecom_1, caption: "Home page" },
        { src: ecom_2, caption: "Products with filters" },
        { src: ecom_3, caption: "Cart view" },
        { src: ecom_4, caption: "Checkout & Payment" },
        { src: ecom_5, caption: "Product View" },
      ],
    },
     {
      slug: "job-portal-ui",
      title: "Job Portal UI",
      type: "Job portal interface design",
      category: "Web Apps",
      year: "2025",
      cover: jp_1,
      summary:
        "A modern job portal UI with a home page, job search page and candidate profile page.",
      links: { live: "", github: "" },
      stack: ["React", "Tailwind CSS"],
      overview:
        "A clean, responsive *job portal interface* covering the three pages candidates use most: the home page, searching for jobs, and managing their profile.",
      features: [
        "Home page with featured jobs and quick search",
        "Job search page with filters",
        "Candidate profile page",
        "Modern, fully responsive design",
      ],
      screenshots: [
        { src: jp_1, caption: "Home page" },
        { src: jp_2, caption: "Job search page" },
        { src: jp_3, caption: "Profile page" },
      ],
    },
    {
      slug: "chatify",
      title: "Chatify",
      type: "Real-time chat application",
      category: "Full Stack",
      year: "2025",
      cover: chat_1,
      summary:
        "A real-time chat app with live notifications, sound effects and image sharing, built to learn how WebSockets work.",
      links: { live: "", github: "" },
      stack: ["MongoDB", "Express", "React", "Node.js", "WebSockets"],
      overview:
        "Chatify was built to *understand WebSocket concepts and workflow* by creating a real, working chat product on the MERN stack with MongoDB.",
      features: [
        "Real-time messaging over WebSockets",
        "Live notifications",
        "Sound effects for incoming messages",
        "Image upload and sharing",
      ],
      screenshots: [
        { src: chat_1, caption: "Sign-in screen" },
        { src: chat_2, caption: "Chat screen with notifications" },
        { src: chat_3, caption: "Image sharing" },
      ],
    },
    {
      slug: "weather-x",
      title: "Weather X",
      type: "Real-time weather app",
      category: "Web Apps",
      year: "2025",
      cover: weather_1,
      summary:
        "A real-time weather app powered by the OpenWeather API, built to learn how external APIs link into enterprise applications.",
      links: { live: "", github: "" },
      stack: ["React", "OpenWeather API"],
      overview:
        "Weather X shows *live weather for any city* using the OpenWeather API. It was created to practise connecting external APIs, a skill that carries straight into enterprise applications.",
      features: [
        "Real-time weather data from OpenWeather API",
        "Search weather by city",
        "Clean, easy-to-read interface",
      ],
      screenshots: [{ src: weather_1, caption: "Current weather" }],
    },
    {
      slug: "speed-type",
      title: "Speed Type",
      type: "Typing speed & accuracy analyser",
      category: "Websites & Tools",
      year: "2025",
      cover: type_1,
      summary:
        "A typing test app that measures speed and accuracy, built for my own practice and learning.",
      links: { live: "", github: "" },
      stack: ["React", "JavaScript"],
      overview:
        "Speed Type is a typing practice tool I built for *myself, for learning*. It measures how fast and how accurately you type and shows the analysis when you finish.",
      features: [
        "Typing speed measurement",
        "Accuracy analysis",
        "Instant result summary",
      ],
      screenshots: [
        { src: type_1, caption: "Typing test with Live speed & accuracy" },
        { src: type_2, caption: "Result analysis" },
        { src: type_3, caption: "History Page" },
      ],
    },
    {
      slug: "vergevector",
      title: "VergeVector",
      type: "Sales web application",
      category: "Web Apps",
      year: "2026",
      status: "Live",
      cover: vv_1,
      summary:
        "A fully responsive sales web application for a marketing-automation client, with email integration and an admin dashboard.",
      links: { live: "", github: "" },
      stack: [
        "React",
        "Node.js",
        "Express",
        "MongoDB Atlas",
        "Netlify",
        "Render",
      ],
      overview:
        "VergeVector is a client-facing web application built to support sales. It combines a polished, fully responsive front end with *email integration* and an *admin dashboard* for managing the business side.",
      solution:
        "Built with React, Node.js and Express on MongoDB Atlas. The front end is deployed on Netlify and the backend on Render, with a custom domain purchased through GoDaddy.",
      features: [
        "Fully responsive design on mobile, tablet and desktop",
        "Email integration for enquiries and notifications",
        "Admin dashboard for managing the application",
        "Custom domain with production hosting",
      ],
      screenshots: [
        { src: vv_1, caption: "Home page" },
        { src: vv_2, caption: "Service page" },
        { src: vv_3, caption: "Cards Section" },
        { src: vv_4, caption: "Contact page" },
      ],
    },
    {
      slug: "explain-it-back",
      title: "Explain It Back",
      type: "AI-powered learning app",
      category: "EdTech",
      year: "2026",
      status: "Live",
      cover: explain_1,
      summary:
        "Explain a concept in your own words and get instant AI analysis showing what you understood and what you missed.",
      links: { live: "", github: "" },
      stack: [
        "React",
        "Node.js",
        "Express",
        "Google Gemini AI",
        "Netlify",
        "Render",
      ],
      overview:
        "Explain It Back turns learning around: you *teach the concept back*, and AI reviews your explanation. It shows what you got right, where the gaps are, and gives quick, clear feedback.",
      solution:
        "Integrated the Google Gemini API through a Node.js and Express backend to analyse each explanation and return a structured report. The React front end is deployed on Netlify and the backend on Render.",
      features: [
        "Explain any concept in your own words",
        "Instant analysis powered by Gemini AI",
        "Clear view of what you got right and what you missed",
        "Quick, simple interface built for fast feedback",
      ],
      screenshots: [
        { src: explain_1, caption: "Landing page" },
        { src: explain_2, caption: "Explanation & analysis report" },
      ],
    },
    // {
    //   slug: "student-management-system",
    //   title: "Student Management System",
    //   type: "College management system",
    //   category: "EdTech",
    //   year: "2026",
    //   status: "Live",
    //   cover: imgStudentDash,
    //   summary:
    //     "A system for colleges to manage staff and students, exam marks, assignments, mark analysis and upcoming events.",
    //   links: { live: "", github: "" },
    //   overview:
    //     "A single system where colleges manage *staff, students, exams and assignments*, with mark analysis and event updates built in.",
    //   features: [
    //     "Staff and student management",
    //     "Exam marks entry and management",
    //     "Assignment management",
    //     "Student mark analysis",
    //     "Upcoming event updates",
    //   ],
    //   screenshots: [
    //     { src: imgStudentDash, caption: "Performance dashboard" },
    //     { src: imgStudentDash, caption: "Student management" },
    //   ],
    // },
  ],
};

/* ═══════════════════════════════════════════════════════════════════════════
   10. PORTFOLIO PAGE — TRAINING GALLERY
═══════════════════════════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════════════════════════
   10. PORTFOLIO PAGE — TRAINING GALLERY
   One card per college / company engagement.
   • title / category / image / description  → used by the current gallery
   • college / location / duration           → extra data, available if you
                                               want to show them separately
═══════════════════════════════════════════════════════════════════════════ */
export const TRAINING = {
  eyebrow: "Training gallery",
  title: "Where ideas *come to life*",
  intro:
    "Workshops, bootcamps and long-term programs delivered at colleges and companies across Tamil Nadu and Karnataka — from one-day sessions to three-month courses.",
  items: [
    {
      title: "MERN Stack Development",
      category: "3 Months",
      college: "Maharaja Institute of Technology",
      location: "Mysuru, Karnataka",
      duration: "3 months",
      image: t36,
      description:
        "Maharaja Institute of Technology, Mysuru, Karnataka · 3 months. A long-term, project-based program covering MongoDB, Express, React and Node.js, from fundamentals to a deployed full-stack application.",
    },
    {
      title: "MERN Stack Development",
      category: "1 Month",
      college: "Karunanidhi Institute of Technology",
      location: "Coimbatore, Tamil Nadu",
      duration: "1 month",
      image: t10,
      description:
        "Karunanidhi Institute of Technology, Coimbatore, Tamil Nadu · 1 month. Hands-on MERN training where students build and ship a complete web application.",
    },

    {
      title: "Java Full Stack Workshop",
      category: "1 Week",
      college: "Akshaya College of Engineering",
      location: "Coimbatore, Tamil Nadu",
      duration: "1 week",
      image: t2,
      description:
        "Akshaya College of Engineering, Coimbatore, Tamil Nadu · 1 week. A weekday workshop on Java, Spring Boot and React with live coding and a mini project.",
    },
    {
      title: "Web Development",
      category: "1 Week",
      college: "Akshaya College of Engineering",
      location: "Coimbatore, Tamil Nadu",
      duration: "1 week",
      image: t1,
      description:
        "Akshaya College of Engineering, Coimbatore, Tamil Nadu · 1 week. Responsive websites with HTML, CSS and JavaScript, built step by step.",
    },
    {
      title: "MySQL & RDBMS",
      category: "1 Week",
      college: "Kongu Nadu Engineering College",
      location: "Namakkal, Tamil Nadu",
      duration: "1 week",
      image: t57,
      description:
        "Kongu Nadu Engineering College, Namakkal, Tamil Nadu · 1 week. Relational database concepts, SQL queries, joins and schema design with practical exercises.",
    },
    {
      title: "Resume & Portfolio Building",
      category: "1 Week",
      college: "Xplore IT Corp",
      location: "Coimbatore, Tamil Nadu",
      duration: "1 week",
      image: t29,
      description:
        "Xplore IT Corp, Coimbatore, Tamil Nadu · 1 week (weekdays). Helping learners craft job-ready resumes and build personal portfolio websites.",
    },
    {
      title: "Coding Contest",
      category: "1 Week",
      college: "Xplore IT Corp",
      location: "Coimbatore, Tamil Nadu",
      duration: "1 week",
      image: t52,
      description:
        "Xplore IT Corp, Coimbatore, Tamil Nadu · 1 week. A week-long coding contest with timed rounds and problem-solving challenges.",
    },
    {
      title: "Android Development Workshop",
      category: "1 Day",
      college: "PSG College of Arts and Science",
      location: "Coimbatore, Tamil Nadu",
      duration: "1 day",
      image: t7,
      description:
        "PSG College of Arts and Science, Coimbatore, Tamil Nadu · 1 day. An introduction to building Android apps, from setup to a working first app.",
    },
    {
      title: "MongoDB Workshop",
      category: "1 Day",
      college: "Karpagam College of Engineering",
      location: "Coimbatore, Tamil Nadu",
      duration: "1 day",
      image: t24,
      description:
        "Karpagam College of Engineering, Coimbatore, Tamil Nadu · 1 day. NoSQL fundamentals, document modelling and CRUD operations in MongoDB.",
    },
    {
      title: "Prompt Engineering",
      category: "1 Day",
      college: "Rathinam College of Engineering",
      location: "Coimbatore, Tamil Nadu",
      duration: "1 day",
      image: t46,
      description:
        "Rathinam College of Engineering, Coimbatore, Tamil Nadu · 1 day. Practical techniques for writing effective prompts and using AI tools in study and development.",
    },
    {
      title: "Career Guidance Workshop",
      category: "1 Day",
      college: "Sri Ranganathar Institute of Engineering and Technology",
      location: "Coimbatore, Tamil Nadu",
      duration: "1 day",
      image: t12,
      description:
        "Sri Ranganathar Institute of Engineering and Technology, Coimbatore, Tamil Nadu · 1 day. Guidance on career paths, skills to build and preparing for placements.",
    },
  ],
};

/* ═══════════════════════════════════════════════════════════════════════════
   11. PORTFOLIO PAGE — SKILLS (grouped automatically by `category`)
═══════════════════════════════════════════════════════════════════════════ */
export const SKILLS = {
  eyebrow: "Technical arsenal",
  title: "Skills & *mastery*",
  intro:
    "The languages, frameworks and tools I reach for every day — grouped by where they live in the stack.",
  items: [
    { name: "React", category: "Frontend", logo: reactLogo },
    { name: "HTML", category: "Frontend", logo: htmlLogo },
    { name: "CSS", category: "Frontend", logo: cssLogo },
    { name: "Tailwind CSS", category: "Frontend", logo: tailwindLogo },
    { name: "Redux", category: "Frontend", logo: reduxLogo },

    { name: "JavaScript", category: "Languages", logo: jsLogo },
    { name: "TypeScript", category: "Languages", logo: tsLogo },
    { name: "Java", category: "Languages", logo: javaLogo },
    { name: "Python", category: "Languages", logo: pyLogo },
    { name: "Kotlin", category: "Languages", logo: ktLogo },

    { name: "Spring Boot", category: "Backend", logo: springbootLogo },
    { name: "Spring Framework", category: "Backend", logo: springLogo },
    { name: "Node.js", category: "Backend", logo: nodeLogo },
    { name: "Express.js", category: "Backend", logo: expressLogo },
    { name: "REST APIs", category: "Backend", logo: apiLogo },

    { name: "MySQL", category: "Databases", logo: mysqlLogo },
    { name: "MongoDB", category: "Databases", logo: mongoLogo },
    { name: "Supabase", category: "Databases", logo: sbLogo },

    { name: "JWT Auth", category: "Security", logo: jwtLogo },
    { name: "Spring Security", category: "Security", logo: securityLogo },

    { name: "Android", category: "Mobile", logo: androidLogo },

    { name: "MilesWeb", category: "Hosting & Deployment", logo: milesweb },
    { name: "Netlify", category: "Hosting & Deployment", logo: netlify },
    { name: "Render", category: "Hosting & Deployment", logo: render },
    { name: "GoDaddy", category: "Hosting & Deployment", logo: godaddy },

    { name: "Claude Code", category: "AI Tools", logo: clLogo },
    { name: "Antigravity", category: "AI Tools", logo: antigravityLogo },
    { name: "ChatGPT", category: "AI Tools", logo: chatgpt },
    { name: "Gemini", category: "AI Tools", logo: gemini },
    { name: "Perplexity", category: "AI Tools", logo: perplexity },

    { name: "Git", category: "Tools", logo: git },
    { name: "GitHub", category: "Tools", logo: github },
    { name: "VS Code", category: "Tools", logo: vsLogo },
    { name: "IntelliJ IDEA", category: "Tools", logo: intellijLogo },
    { name: "Eclipse IDE", category: "Tools", logo: eclipseLogo },
    { name: "Postman", category: "Tools", logo: postmanLogo },

    { name: "Data Structures", category: "Core", logo: dataLogo },
  ],
};
/* ═══════════════════════════════════════════════════════════════════════════
   12. PORTFOLIO PAGE — AWARDS & CERTIFICATES
   Every entry needs a `type`: "award" or "certificate".
   • image        photo of the award or a scan of the certificate.
                  Visitors can click it to see it full size.
   • description  optional, a line or two about what it was for.
   • featured     true = large card with the image at the top of the section.
                  Everything is also listed in the searchable list below.
   • credentialId, verifyUrl, skills, category: optional (mostly certificates).

   To use a real image: put the file in src/assets/awards/, import it at the
   top of this file, e.g.
     import teachersDay from "./assets/awards/teachers-day.webp";
   then replace `certImage` in that entry with `teachersDay`.
═══════════════════════════════════════════════════════════════════════════ */
export const AWARDS = {
  eyebrow: "Recognition",
  title: "Awards & *certificates*",
  intro:
    "Recognition for my work as a developer and trainer, plus certificates from internships, workshops and online platforms.",
  labels: { all: "All", award: "Awards", certificate: "Certificates" },
  typeNames: { award: "Award", certificate: "Certificate" },
  listTitle: "Full list",
  searchPlaceholder: "Search awards & certificates…",
  emptyText: "Nothing matches your search.",
  verifyLabel: "Verify",
  viewLabel: "View",
  items: [
    /* ── Awards ── */
    {
      type: "award",
      title: "Teachers' Day Award",
      issuer: "Xplore IT Corp",
      date: "Sep 2026",
      image: a10,
      description:
        "Honoured on Teachers' Day for good efforts, strong skills and consistent engagement as a trainer.",
      featured: true,
    },
    {
      type: "award",
      title: "Best Technical Performer of the Year",
      issuer: "Xplore IT Corp",
      date: "Jun 2026",
      image: a4,
      description:
        "Awarded for the strongest technical performance across the year.",
      featured: true,
    },
    {
      type: "award",
      title: "Star Performer of the Month",
      issuer: "Xplore IT Corp",
      date: "Mar 2026",
      image: a7,
      description:
        "Recognised as the month's star performer for outstanding work and contribution.",
      featured: true,
    },
    {
      type: "award",
      title: "One Year of Excellence",
      issuer: "Xplore IT Corp",
      date: "Nov 2025",
      image: a9,
      description:
        "Recognised for successfully completing one year at Xplore IT Corp as a developer and trainer.",
      featured: false,
    },
    {
      type: "award",
      title: "Chief Guest, Innovo8Fest",
      issuer: "Innovo8Fest",
      date: "Apr 2026",
      image: a6,
      description:
        "Invited as the Chief Guest for Innovo8Fest in recognition of my work as a developer and trainer.",
      featured: false,
    },
    {
      type: "award",
      title: "Star Performer of the Month",
      issuer: "Xplore IT Corp",
      date: "Jun 2025",
      image: a7,
      description:
        "Recognised as the month's star performer for outstanding work and contribution.",
      featured: false,
    },
    {
      type: "award",
      title: "Star Performer of the Month",
      issuer: "Xplore IT Corp",
      date: "Nov 2024",
      image: a7,
      description:
        "Recognised as the month's star performer, in my first month with the company.",
      featured: false,
    },

    /* ── Certificates ── */
    {
      type: "certificate",
      title: "MERN Stack Internship Completion",
      issuer: "Accent Techno Soft",
      date: "Aug 2024",
      category: "Internship",
      image: c1,
      skills: ["MongoDB", "Express", "React", "Node.js"],
      featured: false,
      verifyUrl: "",
    },
    {
      type: "certificate",
      title: "Java Problem Solving",
      issuer: "HackerRank",
      date: "2025",
      category: "Backend",
      image: c5,
      skills: ["Java", "Problem Solving", "Data Structures", "Algorithms"],
      featured: false,
      verifyUrl: "",
    },

    {
      type: "certificate",
      title: "MERN Stack Workshop",
      issuer: "Yale IT Skill Hub",
      date: "2024",
      category: "Workshop",
      image: certImage,
      skills: ["MongoDB", "Express", "React", "Node.js"],
      featured: false,
      verifyUrl: "",
    },
    {
      type: "certificate",
      title: "Web Development Internship",
      issuer: "OneData",
      date: "2023",
      category: "Internship",
      image: c6,
      skills: ["HTML", "CSS", "JavaScript"],
      featured: false,
      verifyUrl: "",
    },
    {
      type: "certificate",
      title: "Adobe Photoshop (Participation)",
      issuer: "Let's Game Tech",
      date: "2023",
      category: "Design",
      image: c6,
      skills: ["Adobe Photoshop", "Image Editing"],
      featured: false,
      verifyUrl: "",
    },
    {
      type: "certificate",
      title: "Game Development (Participation)",
      issuer: "Let's Game Tech",
      date: "2023",
      category: "Game Dev",
      image: c4,
      skills: ["Game Development"],
      featured: false,
      verifyUrl: "",
    },
    {
      type: "certificate",
      title: "Business Leadership (Participation)",
      issuer: "",
      date: "2022",
      category: "Leadership",
      image: c2,
      skills: ["Leadership", "Business"],
      featured: false,
      verifyUrl: "",
    },
  ],
};

/* ═══════════════════════════════════════════════════════════════════════════
   13. PORTFOLIO PAGE — EXPERIENCE & EDUCATION
═══════════════════════════════════════════════════════════════════════════ */
export const EXPERIENCE = {
  eyebrow: "Career journey",
  title: "Experience & *education*",
  intro:
    "A timeline of roles, projects, and learning milestones, from an internship to building enterprise products and training hundreds of students.",
  stats: [
    { value: "2+", label: "Years XP" },
    { value: "2000+", label: "Students trained" },
    { value: "10+", label: "Projects built" },
    { value: "3", label: "Companies" },
  ],
  workTitle: "Work",
  educationTitle: "Education",
  highlightsLabel: "Highlights",
  currentLabel: "Current",
  work: [
    {
      role: "MERN Stack Developer",
      company: "Xplore Intellects Private Limited",
      location: "Coimbatore, Tamil Nadu",
      period: "Jul 2025 — Present",
      type: "Full-time",
      current: true,
      summary:
        "Building full-stack web applications for clients and internal products using the MERN stack, working alongside my training role at Xplore IT Corp.",
      highlights: [
        "Developing enterprise applications with React, Node.js, Express and MySQL",
        "Building admin dashboards, role-based access and reporting modules",
        "Integrating third-party services, email and payment-ready workflows",
        "Deploying and maintaining applications in production",
      ],
      tags: ["React", "Node.js", "Express", "MySQL", "MongoDB"],
    },
    {
      role: "Java Full Stack Developer & Trainer",
      company: "Xplore IT Corp",
      location: "Coimbatore, Tamil Nadu",
      period: "Nov 2024 — Present",
      type: "Full-time",
      current: true,
      summary:
        "Joined before completing my degree. I develop software for the company's IT startup and train students and professionals in Java Full Stack, MERN, databases and more.",
      highlights: [
        "Delivered workshops and programs at 10+ colleges across Tamil Nadu and Karnataka, from 1-day sessions to a 3-month MERN course",
        "Trained 2000+ students through hands-on, project-based sessions",
        "Built full-stack products including Xplore 360 and Xamify",
        "Designed curriculum for Java Full Stack, MERN, MySQL, Python and web development",
        "Ran resume, portfolio and career guidance sessions",
      ],
      tags: ["Java", "Spring Boot", "React", "MySQL", "Training"],
    },
    {
      role: "MERN Stack Intern",
      company: "Accent Techno Soft",
      location: "Coimbatore, Tamil Nadu",
      period: "Aug 2024",
      type: "Internship · 1 month",
      current: false,
      summary:
        "A one-month internship focused on MERN stack development, working on real project tasks and learning team workflows.",
      highlights: [
        "Worked with MongoDB, Express, React and Node.js on live tasks",
        "Built and connected REST APIs to React front ends",
        "Learned Git workflows and collaborative development",
      ],
      tags: ["MongoDB", "Express", "React", "Node.js"],
    },
  ],
  education: [
    {
      role: "Bachelor of Engineering",
      company: "Sri Ranganathar Institute of Engineering and Technology",
      field: "Computer Science & Engineering",
      location: "Coimbatore, Tamil Nadu",
      period: "2021 — 2025",
      type: "B.E. CSE",
      current: false,
      summary:
        "Studied core computer science fundamentals including data structures, algorithms, databases, operating systems and software engineering, while building real projects alongside.",
      highlights: [
        "Started working as a developer and trainer before completing the degree",
        "Built full-stack projects alongside coursework",
        "Core subjects: DBMS, Operating Systems, Computer Networks, OOP",
      ],
      tags: ["Java", "Python", "DBMS", "Algorithms", "Web Development"],
    },
    {
      role: "Higher Secondary Certificate",
      company: "Government Higher Secondary School, Vagarayampalayam",
      field: "Bio-Maths Group",
      location: "Coimbatore, Tamil Nadu",
      period: "2019 — 2021",
      type: "Bio-Maths",
      current: false,
      summary:
        "Completed higher secondary education in the Bio-Maths group before moving into engineering.",
      highlights: [
        "Studied Biology and Mathematics in the Bio-Maths group",
        "Built the foundation that led to Computer Science in college",
      ],
      tags: ["Biology", "Mathematics", "Physics", "Chemistry"],
    },
  ],
};

/* ═══════════════════════════════════════════════════════════════════════════
   14. CONTACT PAGE
   The form sends straight to your inbox through EmailJS (see .env.example).
   The email subject becomes "Portfolio Contact Form: <title>", where title is
   the chosen topic — or "Workshop booking: <program>" for bookings.
═══════════════════════════════════════════════════════════════════════════ */
export const CONTACT = {
  eyebrow: "Contact",
  title: "Let's build something *together*.",
  intro:
    "Have a project or training requirement? I typically respond *within 24 hours*.",
  details: [
    { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { label: "Phone", value: SITE.phone, href: SITE.phoneHref },
    { label: "Location", value: SITE.location, href: "" },
  ],
  availability: {
    title: "Currently available",
    text: "Open for full-stack development projects, corporate training programs, and technical mentorship engagements.",
    capacity: 72, // percent, drives the bar
    capacityLabel: "72% capacity available this month",
  },
  socialsLabel: "Elsewhere",
  form: {
    title: "Send a message",
    note: "All fields are required.",
    labels: {
      name: "Your name",
      email: "Email address",
      subject: "What's it about?",
      message: "Message",
    },
    placeholders: {
      name: "Jane Doe",
      email: "you@company.com",
      message: "Tell me about your project or training requirement…",
    },
    subjects: [
      "Project Development",
      "Corporate Training",
      "Mentorship",
      "Collaboration",
      "Other",
    ],
    errors: {
      name: "Please tell me your name.",
      email: "Please enter a valid email address.",
      subject: "Pick a topic.",
      message: "A short message helps me reply properly.",
    },
    maxLength: 1000,
    submitLabel: "Send message",
    sendingLabel: "Sending…",
    successTitle: "Message sent.",
    successText:
      "Thanks for reaching out — your message is in my inbox and I'll reply within 24 hours. Anything urgent? Write to me directly at",
    successReset: "Write another message",
    sendError:
      "Sorry — your message couldn't be sent. Please try again in a moment, or email me directly at",
    rateLimited:
      "Your message was just sent — please wait half a minute before sending another.",
    // Used when someone clicks "Book a workshop" on a training program.
    // {program}, {duration} and {format} are replaced automatically.
    booking: {
      label: "Booking request",
      clear: "Clear",
      subject: "Corporate Training",
      emailSubject: "Workshop booking: {program}",
      message:
        "Hi Stephen,\n\nI'd like to book the {program} program ({duration}, {format}).\n\nOrganisation / college: \nNumber of participants: \nPreferred dates: \nOnline or on-site: \n\nThanks!",
    },
  },
};

/* ═══════════════════════════════════════════════════════════════════════════
   15. FAQ (shown on every page)
═══════════════════════════════════════════════════════════════════════════ */
export const FAQ = {
  eyebrow: "Questions",
  title: "Frequently *asked*",
  intro: "Everything you need to know about working together.",
  prompt: {
    text: "Can't find your answer?",
    label: "Ask me directly",
    to: "/contact",
  },
  items: [
    {
      question: "What makes your development approach different?",
      answer:
        "I focus on scalable architecture, clean code structure, security implementation, and performance optimization. My solutions are designed for real-world production environments — not just demos.",
    },
    {
      question: "What is your experience as a corporate trainer?",
      answer:
        "I have trained students and professionals in Java Full Stack and MERN stack technologies, emphasizing hands-on coding, live project demonstrations, and industry-standard best practices that translate directly to the workplace.",
    },
    {
      question: "Do you design complete system architecture?",
      answer:
        "Yes. I design RESTful backend architecture, database schemas, authentication flows, and frontend folder structures for maintainable and scalable applications — from day one to production.",
    },
    {
      question: "Can you assist with interview preparation?",
      answer:
        "Yes, I provide structured guidance in Java, Spring Boot, React, SQL, and system design to help candidates prepare for technical interviews with real confidence.",
    },
    {
      question: "Do you offer end-to-end project development?",
      answer:
        "Yes, from requirement analysis to deployment — including frontend, backend, database integration, API security, and cloud basics. Every phase, handled professionally.",
    },
  ],
};

/* ═══════════════════════════════════════════════════════════════════════════
   16. CALL-TO-ACTION BANNER (shown on every page, above the footer)
═══════════════════════════════════════════════════════════════════════════ */
export const CTA_BANNER = {
  eyebrow: "Ready to build or upskill?",
  title: "Have a project in *mind?*",
  text: "I specialise in enterprise-grade applications and practical, industry-focused training. Let's collaborate to build powerful software and future-ready developers.",
  points: [
    {
      title: "Secure, scalable solutions",
      text: "Enterprise-grade full-stack applications built for performance, resilience, and security at every layer.",
    },
    {
      title: "Corporate training programs",
      text: "Practical, industry-focused training in Java Full Stack & MERN for teams ready to level up.",
    },
    {
      title: "Architecture to deployment",
      text: "Complete lifecycle support — fundamentals to advanced systems, design to production-grade delivery.",
    },
  ],
  cta: { label: "Start the conversation", to: "/contact" },
  note: "No commitment · just a conversation",
};

/* ═══════════════════════════════════════════════════════════════════════════
   17. OTHERS PAGE — HOBBIES
═══════════════════════════════════════════════════════════════════════════ */
export const HOBBIES = {
  eyebrow: "Beyond the code",
  title: "Things I *love* & do",
  intro:
    "Life outside the terminal: the music, games, rides and habits that keep the developer mind sharp.",
  stats: [
    { value: "7", label: "Hobbies" },
    { value: "∞", label: "Curiosity" },
    { value: "Daily", label: "Practice" },
    { value: "Always", label: "Learning" },
  ],
  quote: {
    text: "The best developers are *curious humans first*, engineers second.",
    by: "Stephen Joseph",
  },
  items: [
    {
      title: "Music",
      subtitle: "Keyboardist",
      tag: "Creative",
      image: hobbyKeys,
      text: "I play the keyboard. Music is how I switch off after a long day of code and classes.",
    },
    {
      title: "Chess",
      subtitle: "Chess player",
      tag: "Strategy",
      image: hobbyChess,
      text: "Thinking several moves ahead, the same planning mindset I use when designing software.",
    },
    {
      title: "Rubik's Cube",
      subtitle: "Fastest cube solver",
      tag: "Focus",
      image: hobbyCube,
      text: "Speed-cubing is pure pattern recognition and practice, the same skills that make debugging fun.",
    },
    {
      title: "Bike Riding",
      subtitle: "Travel & road trips",
      tag: "Adventure",
      image: null,
      text: "I love riding and travelling to new places. Time on the road clears the mind better than any productivity app.",
    },
    {
      title: "Reading Books",
      subtitle: "Books & ideas",
      tag: "Learning",
      image: null,
      text: "Reading keeps me curious and gives me fresh ideas for both my code and my classroom.",
    },
    {
      title: "Coffee",
      subtitle: "Brewing & tasting",
      tag: "Lifestyle",
      image: null,
      text: "A good cup of coffee is my ritual before a long coding session or a day of training.",
    },
    {
      title: "Learning New Skills",
      subtitle: "Always a student",
      tag: "Growth",
      image: null,
      text: "As a trainer, I stay a learner. I'm always picking up new technologies and skills to bring back to my students.",
    },
  ],
};

/* ═══════════════════════════════════════════════════════════════════════════
   18. OTHERS PAGE — 3D PHOTO GALLERY
═══════════════════════════════════════════════════════════════════════════ */
export const GALLERY = {
  eyebrow: "My journey",
  title: "Trainer & *developer*",
  intro:
    "My journey as a developer and trainer — building full-stack applications while guiding students to learn and grow in modern technologies.",
  hint: "Drag to explore · click a photo to open",
  images: [
    portraitStudio,
    t1,
    t2,
    t3,
    t4,
    t7,
    t11,
    t16,
    t19,
    t22,
    t24,
    t25,
    t28,
    t29,
    t34,
    t35,
    t37,
    t38,
    t43,
    t44,
    t47,
    t48,
    t49,
    t50,
    t52,
    t53,
    t54,
    t56,
    t57,
    a1,
    a2,
    a3,
  ].map((src) => ({ src, alt: "Training session" })),
};

/* ═══════════════════════════════════════════════════════════════════════════
   19. FOOTER
═══════════════════════════════════════════════════════════════════════════ */
export const FOOTER = {
  headline: "Let's build something *exceptional.*",
  text: "Open for freelance projects, corporate training, and collaborations.",
  cta: { label: "Get in touch", to: "/contact" },
  columns: {
    pages: "Pages",
    platforms: "Platforms",
    connect: "Connect",
    local: "Local time",
  },
  backToTop: "Back to top",
};

/* ═══════════════════════════════════════════════════════════════════════════
   20. 404 PAGE
═══════════════════════════════════════════════════════════════════════════ */
export const NOT_FOUND = {
  eyebrow: "Error 404",
  title: "This page took a *wrong turn*.",
  text: "The link may be broken or the page may have moved.",
  cta: { label: "Back to home", to: "/" },
};

/* ═══════════════════════════════════════════════════════════════════════════
   20a. LAUNCH LOADER (shown before the site appears)
   • enabled         false turns the loader off completely
   • durationMs      how long the counter runs from 0 to 100. The curtain lift
                     adds about 1.5s, so 5000 ≈ a 6.5-second intro in total.
   • oncePerSession  true = only on the first visit in a browser tab;
                     false = on every full page load / refresh
   • messages        status lines shown one after another while it loads
   Visitors can skip it, and people who prefer reduced motion get a short version.
═══════════════════════════════════════════════════════════════════════════ */
export const LOADER = {
  enabled: true,
  durationMs: 5000,
  oncePerSession: true,
  label: "Launching portfolio",
  ring: "Launching portfolio • Developer • Trainer • ",
  messages: [
    "Initialising workspace",
    "Compiling projects",
    "Loading training programs",
    "Polishing the details",
    "Ready for launch",
  ],
  skipLabel: "Skip intro",
};

/* ═══════════════════════════════════════════════════════════════════════════
   20b. COMING SOON PAGE
   Shown instead of the whole site when SITE_LIVE is false in src/App.jsx.
   • launchDate: ISO date with your time zone. Leave "" to hide the countdown.
   • progress:   0–100, drives the launch progress bar (set null to hide).
   • The notify form opens the visitor's email app addressed to SITE.email.
═══════════════════════════════════════════════════════════════════════════ */
export const COMING_SOON = {
  pageTitle: "Stephen Joseph — Coming soon",
  eyebrow: "New portfolio · Coming soon",
  title: "Something *worth the wait* is on its way.",
  text: "I'm putting the finishing touches on a new home for my work as a full-stack developer and corporate trainer. Projects, programs and case studies — launching shortly.",
  launchDate: "2027-01-01T10:00:00+05:30",
  countdownLabels: {
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
  },
  launchedText: "Launching any moment now.",
  progress: 85,
  progressLabel: "Build progress",
  ring: "Portfolio launching soon • Developer • Trainer • ",
  notify: {
    label: "Get notified at launch",
    placeholder: "you@company.com",
    button: "Notify me",
    error: "Please enter a valid email address.",
    emailSubject: "Notify me when your portfolio launches",
    emailBody:
      "Hi Stephen,\n\nPlease let me know when your new portfolio is live.\n\nMy email: {email}",
    success:
      "Thanks! Your email app has opened — just hit send and I'll let you know at launch.",
  },
  directLabel: "Need something now? Write to me at",
};
