import type {
  SkillCategory,
  Project,
  ExperienceItem,
  Achievement,
  CPProfile,
  Testimonial,
  SiteConfig,
} from "@/types";

export const siteConfig: SiteConfig = {
  name: "Manu Babu Arja",
  initials: "MB",
  roles: [
    "Full Stack Developer",
    "AI/ML Enthusiast",
    "Cloud Computing Learner",
    "Problem Solver",
  ],
  location: "Vijayawada, Andhra Pradesh",
  email: "manubabu1001@gmail.com",
  phone: "+91 9703630025",
  linkedin: "https://linkedin.com/in/Manu-Babu-Arja",
  github: "https://github.com/ManubabuArja",
  resumeUrl: "/resume.pdf",
  tagline:
    "Aspiring software engineer building at the intersection of AI, web, and automation — leading hackathon teams by day, finding rhythm at the piano by night.",
  about: {
    summary:
      "I'm a final-year Computer Science student at VRSEC, Vijayawada, with a 9.1 CGPA and a habit of turning ideas into shipped projects. My work spans price-tracking automation, AI-assisted healthcare tooling, and institutional data systems — usually with Python and React doing the heavy lifting. I lead from the front in hackathons, design for Creatix Club, and treat debugging the way I treat practicing piano: slowly, then all at once.",
    objective:
      "Looking for Software Engineer, Full Stack Developer, AI/ML Engineer, or Cloud Engineer roles where I can build production systems, learn from senior engineers, and ship things people actually use.",
    interests: [
      "Applied AI/ML",
      "Web Automation",
      "Cloud Infrastructure",
      "Full Stack Systems",
      "Data-Driven Products",
    ],
  },
};

export const education = [
  {
    school: "Velagapudi Ramakrishna Siddartha Engineering College",
    degree: "B.S. Computer Science",
    detail: "CGPA 9.1",
    period: "Sep 2023 — May 2027",
    location: "Vijayawada, Andhra Pradesh",
  },
  {
    school: "Narayana Junior College",
    degree: "MPC (Math, Physics, Chemistry)",
    detail: "96.5%",
    period: "Jun 2021 — May 2023",
    location: "Vijayawada, Andhra Pradesh",
  },
  {
    school: "The Brilliants EM High School",
    degree: "Schooling",
    detail: "96.5%",
    period: "May 2021",
    location: "Vijayawada, Andhra Pradesh",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    items: [
      { name: "Python", level: 90 },
      { name: "Java", level: 75 },
      { name: "JavaScript", level: 85 },
      { name: "C", level: 70 },
      { name: "SQL", level: 80 },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React.js", level: 88 },
      { name: "Next.js", level: 75 },
      { name: "HTML / CSS", level: 90 },
      { name: "TailwindCSS", level: 85 },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Flask", level: 75 },
      { name: "Python (APIs)", level: 80 },
      { name: "Firebase", level: 78 },
      { name: "Selenium", level: 85 },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "MySQL", level: 78 },
      { name: "SQLite", level: 80 },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { name: "Linux", level: 75 },
      { name: "GitHub", level: 88 },
      { name: "Firebase Hosting", level: 70 },
      { name: "Vercel", level: 72 },
    ],
  },
  {
    title: "AI / ML",
    items: [
      { name: "Pandas", level: 80 },
      { name: "NumPy", level: 78 },
      { name: "Data Automation", level: 82 },
      { name: "Report Summarization", level: 70 },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "VS Code", level: 92 },
      { name: "Jupyter Notebook", level: 80 },
      { name: "Eclipse", level: 65 },
      { name: "Canva / Filmora / Photoshop", level: 75 },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "ai-fashion-price-tracking",
    title: "AI Fashion Tech & Price Tracking",
    description:
      "E-commerce intelligence platform that tracks prices across Amazon, Flipkart, Myntra, Ajio, and Meesho, emailing users when a watched product drops in price. A recommendation module compares ratings and price trends to suggest the best site to buy from.",
    stack: ["Selenium", "Python", "ReactJS", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/ManubabuArja",
    demo: null,
    featured: true,
    placeholder: false,
  },
  {
    id: "nirf-rank-automation",
    title: "NIRF Rank Automation",
    description:
      "End-to-end automation platform that extracts, validates, and prepares institutional data for National Institutional Ranking Framework (NIRF) submissions. Identifies the parameters where an institution is lagging and generates targeted, data-driven improvement suggestions.",
    stack: ["Python", "Selenium", "Data Automation"],
    github: "https://github.com/ManubabuArja",
    demo: null,
    featured: true,
    placeholder: false,
  },
  {
    id: "healthwallet",
    title: "HealthWallet — AI-Driven Healthcare Platform",
    description:
      "Healthcare platform with AI modules for report analysis, accident detection, and patient monitoring. Ships with a Python backend for medical imaging and chatbot summarization, a TailwindCSS + Firebase-authenticated React frontend, and a Web3 wallet for verifiable, secure health-record ownership.",
    stack: ["ReactJS", "Python", "TailwindCSS", "Firebase", "Web3"],
    github: "https://github.com/ManubabuArja",
    demo: null,
    featured: true,
    placeholder: false,
  },
  {
    id: "ai-virtual-trial-room",
    title: "AI-Powered Virtual Trial Room",
    description:
      "Placeholder entry — add your real project summary here. Suggested framing: an AI try-on experience that overlays clothing on a user's photo or webcam feed using pose estimation, so shoppers can preview fit before buying.",
    stack: ["Add your stack"],
    github: null,
    demo: null,
    featured: false,
    placeholder: true,
  },
  {
    id: "ai-recommended-closet",
    title: "AI Recommended Closet System",
    description:
      "Placeholder entry — add your real project summary here. Suggested framing: a wardrobe-recommendation engine that suggests outfit pairings from a user's existing closet based on occasion, weather, and personal style history.",
    stack: ["Add your stack"],
    github: null,
    demo: null,
    featured: false,
    placeholder: true,
  },
];

export const experience: ExperienceItem[] = [
  {
    id: "creatix-designer",
    type: "experience",
    title: "Designer",
    org: "Creatix Club, VRSEC",
    period: "2024 — Present",
    description:
      "Contribute to creative media projects including video editing and graphic design. Assist with social media campaigns and content creation for college events. Designed and developed event websites — including hackathons — covering details, registration, and real-time updates.",
  },
  {
    id: "hackathon-lead",
    type: "hackathon",
    title: "Hackathon Team Lead & Developer",
    org: "Multiple Collegiate Hackathons",
    period: "2024 — Present",
    description:
      "Led teams across multiple hackathons, scoping and building projects spanning AI, automation, and web development under tight deadlines.",
  },
  {
    id: "cricket",
    type: "extracurricular",
    title: "Cricket Player",
    org: "VRSEC Inter-Branch Tournaments",
    period: "2023 — Present",
    description: "Represented VRSEC in inter-branch cricket tournaments.",
  },
  {
    id: "piano",
    type: "extracurricular",
    title: "Pianist",
    org: "College Cultural Events",
    period: "2023 — Present",
    description: "Performed at cultural events and college programs.",
  },
];

export const achievements: Achievement[] = [
  {
    title: "Hackathon Team Lead",
    description:
      "Led multiple hackathon teams from concept to demo, shipping working AI, automation, and web projects under time pressure.",
  },
  {
    title: "9.1 CGPA — B.S. Computer Science",
    description:
      "Maintaining a 9.1 CGPA at VRSEC while building and shipping independent projects alongside coursework.",
  },
  {
    title: "96.5% — Intermediate (MPC)",
    description: "Scored 96.5% in Math, Physics, and Chemistry at Narayana Junior College.",
  },
  {
    title: "Creatix Club Designer",
    description:
      "Built event websites and led visual content for hackathons and college-wide campaigns.",
  },
];

export const cpProfiles: CPProfile[] = [
  {
    platform: "LeetCode",
    username: "Add your handle",
    url: "https://leetcode.com/",
    stat: "Add solved count",
  },
  {
    platform: "CodeChef",
    username: "Add your handle",
    url: "https://www.codechef.com/",
    stat: "Add rating",
  },
  {
    platform: "Codeforces",
    username: "Add your handle",
    url: "https://codeforces.com/",
    stat: "Add rating",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Add a teammate or mentor",
    role: "Hackathon teammate",
    quote:
      "Placeholder — swap in a real quote from a professor, mentor, or hackathon teammate once you have one. Authentic testimonials carry far more weight with recruiters than generic ones.",
  },
  {
    name: "Add a club lead",
    role: "Creatix Club",
    quote:
      "Placeholder — ask a Creatix Club collaborator for a short line about working with you on event sites or campaigns.",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "CP", href: "#competitive-programming" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];
