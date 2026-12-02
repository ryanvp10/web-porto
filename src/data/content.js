import { Github, Linkedin, Mail, Instagram } from 'lucide-react';

export const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Goals', id: 'goals' },
];

export const PROFILE = {
  name: 'Ryan Sapta',
  fullName: 'Ryan Sapta Adi Putra DS',
  role: 'Junior Full-Stack Developer',
  roles: ['Junior Full-Stack Developer', 'AI App Builder', 'Automation Engineer'],
  pitch:
    'I build AI-powered web apps with React, Node.js, and RAG pipelines — after five years keeping high-volume production lines running.',
  location: 'Bekasi, Indonesia',
  timezone: 'WIB (UTC+7)',
  availability: 'Open to junior full-stack roles',
  resumeUrl:
    'https://drive.google.com/file/d/17AayKUaHQTomsnYww0jpH0Vw7iz0914E/view?usp=sharing',
  email: 'ryansapta10@gmail.com',
};

export const PROJECTS = [
  {
    slug: 'resepai',
    title: 'ResepAI',
    year: '2026',
    outcome: 'AI cooking assistant grounded in 10K+ localized Indonesian recipes.',
    description:
      'RAG pipeline with LangChain.js and ChromaDB behind a bilingual (ID/EN) chat interface, so answers cite real recipes instead of hallucinating. Gemini API through a Node.js/Express backend.',
    tech: ['React', 'Node.js', 'Express', 'LangChain', 'ChromaDB', 'Gemini API'],
    imageUrl: '/previews/resepai.png',
    liveUrl: 'https://recipe-chat.netlify.app/',
    repoUrl: 'https://github.com/ryanvp10/recipe-chatbot',
  },
  {
    slug: 'mtc-monitoring',
    title: 'MTC Monitoring',
    year: '2026',
    outcome: 'Offline-first maintenance system (CMMS) that works without internet.',
    description:
      'Equipment, parts, and inventory records live in the browser (Dexie/IndexedDB) for factory floors with unreliable connectivity, then sync through Cloudflare Workers + D1. Built from five years of machine-maintenance work.',
    tech: ['React', 'TypeScript', 'Vite', 'Dexie', 'Cloudflare Workers', 'D1'],
    imageUrl: null,
    liveUrl: 'https://mtc-monitoring.ryansapta10.workers.dev/',
    repoUrl: 'https://github.com/ryanvp10/mtc-monitoring',
  },
  {
    slug: 'financial-tracker',
    title: 'Financial Tracker',
    year: '2026',
    outcome: 'Expenses logged from plain Telegram chat messages — no forms.',
    description:
      'A Telegram bot extracts and categorizes expenses from natural-language messages; a React dashboard shows income vs. expense and category breakdowns over an Express + PostgreSQL API.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Telegram Bot API'],
    imageUrl: '/previews/financial-tracker.png',
    liveUrl: 'https://personaltrac.netlify.app/',
    repoUrl: 'https://github.com/ryanvp10/personal-tracker',
  },
  {
    slug: 'tremorid',
    title: 'TremorID',
    year: '2026',
    outcome: 'Real-time Indonesia earthquake monitor with AI chat and Telegram alerts.',
    description:
      'Interactive Leaflet map and CesiumJS 3D globe plotting BMKG earthquakes, natural-language questions about recent quakes, and a bot pushing alerts for magnitude 5.0+. Backend polls BMKG every 5 minutes.',
    tech: ['React', 'CesiumJS', 'Leaflet', 'Node.js', 'Express', 'SQLite'],
    imageUrl: '/previews/tremorid.png',
    liveUrl: 'https://tremorid.netlify.app/',
    repoUrl: 'https://github.com/ryanvp10/Tremorid',
  },
];

export const ABOUT = [
  "I'm an instrumentation engineer (UGM) who builds and ships production web apps. For the past five years I've kept high-volume production lines running at Epson — root-cause analysis, preventive maintenance, and leading rapid-response repair teams. That discipline shows up in how I write software: measure first, fix the cause, make it reliable.",
  "Since then I've designed, built, and deployed full-stack applications end-to-end: an AI cooking assistant running a RAG pipeline, an offline-first maintenance system, a finance tracker driven through a Telegram bot, and a real-time earthquake monitor with a 3D globe.",
  'Based in Bekasi, Indonesia (WIB, UTC+7) — comfortable overlapping EU mornings and US evenings. Open to junior full-stack roles, remote or local.',
];

export const SKILLS = [
  'React',
  'TypeScript',
  'Node.js',
  'Express',
  'PostgreSQL',
  'Tailwind CSS',
  'LangChain',
  'ChromaDB',
  'Gemini API',
  'AWS',
  'Git',
];

export const CERTIFICATIONS = [
  {
    name: 'AWS Certified Cloud Practitioner',
    image:
      'https://images.credly.com/size/340x340/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png',
    link: 'https://www.credly.com/badges/8c11b72a-85c6-40c4-b006-299873f02df3/public_url',
  },
];

export const BUCKET_LIST = [
  { id: 1, item: 'Work as a Software Engineer', done: false },
  { id: 2, item: 'Working remotely from anywhere', done: false },
  { id: 3, item: 'Visit Mekkah, Madinah, and Manchester', done: false },
  { id: 4, item: 'Buy original jersey Manchester United', done: false },
  { id: 5, item: 'Featured once in media', done: false },
  { id: 6, item: 'Buy a car', done: false },
  { id: 7, item: 'Live a month in Bali', done: false },
  { id: 8, item: 'Build web portfolio', done: true },
  { id: 9, item: 'Visit Labuan Bajo', done: false },
  { id: 10, item: 'Run a half-marathon', done: false },
  { id: 11, item: 'Visit Europe', done: false },
  { id: 12, item: 'Buy a Macbook and Iphone', done: false },
  { id: 13, item: 'Solve all easy LeetCode', done: false },
  { id: 14, item: 'Get certified CCP', done: true },
];

export const SOCIALS = [
  { label: 'GitHub', icon: Github, url: 'https://github.com/ryanvp10' },
  { label: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/ryansapta/' },
  { label: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/ryansapta_/' },
  { label: 'Email', icon: Mail, url: 'mailto:ryansapta10@gmail.com' },
];
