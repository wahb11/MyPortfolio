import React from "react";
import { BsLinkedin, BsWhatsapp } from "react-icons/bs";
import { IoLogoGithub } from "react-icons/io";
import { LuGraduationCap } from "react-icons/lu";
import { ExperienceProps, SocialLinksType } from "./types";
export const FEATURED_PROJECTS = [
  {
    title: "Drowsiness Detection System(AlertMate)",
    summary:
      "An AI-powered real-time drowsiness detection system that monitors driver alertness using computer vision and deep learning. Detects eye closure and head movements to trigger alerts and prevent accidents.",
    github: "https://github.com/wahb11/AlertMate-F",
    tech: ["Python", "OpenCV", "Hugging Face", "TensorFlow", "Deep Learning"],
  },
  {
    title: "Fear Insight",
    summary:
      "Unlock Hidden Fears, Drive Data-Driven Insights. A full-stack web application built with React and Supabase, featuring data-driven insights, secure payments via Stripe, and a modern UI with TypeScript and Zod validation.",
    github: "https://github.com/wahb11/fear-insight",
    tech: ["React", "TypeScript", "Supabase", "Stripe", "Python", "PostCSS"],
  },
  {
    title: "Weather App",
    summary:
      "A beautiful, modern weather application built with React Native and Expo. Features real-time weather data, dynamic gradient backgrounds based on weather conditions, glassmorphism UI effects, and location-based hourly and 7-day forecasts.",
    github: "https://github.com/wahb11/weather-app",
    tech: ["React Native", "Expo", "TypeScript", "OpenWeatherMap API"],
  },
  {
    title: "AI Website Assistant",
    summary:
      "A production-ready RAG-powered AI assistant that answers user questions based solely on provided website data. Features vector similarity search, hallucination prevention, and a ChatGPT-like interface built with Next.js and Supabase.",
    github: "https://github.com/wahb11/ai-website-assistant",
    tech: ["Next.js", "TypeScript", "OpenAI", "Supabase", "pgvector", "Tailwind"],
  },
  {
    title: "Kidney Stone Detection",
    summary:
      "The system will utilize image processing and computer vision techniques to analyze the CT images. The extracted features will be used to train CNN & SVM, to classify the images into positive and Negative.",
    github: "https://github.com/wahb11/Kidney-Stone-Detection",
    tech: ["Python", "Gradio"],
  },
  {
    title: "Shop Management System",
    summary:
      "Users can track inventory and sales records, create employees for product sales, and add,view, update, delete products. This system is developed in C# Windows Form with an MS SQL database.",
    github: "https://github.com/wahb11/Shop-Management-System",
    tech: ["C# Win Forms", "MS SQL"],
  },
];
export const NAV_LINKS = [
  { title: "Home", link: "/" },
  { title: "Skills", link: "#skills" },
  { title: "Education", link: "#education" },
  { title: "Projects", link: "#projects" },
];
export const SOCIAL_LINKS: SocialLinksType[] = [
  { href: "https://github.com/wahb11", Icon: <IoLogoGithub size={25} /> },
  { href: "https://www.linkedin.com/in/muhammad-wahb-usman-b89a25355/", Icon: <BsLinkedin size={25} color="#0a66c2" /> },
  { href: "https://wa.me/923214281575", Icon: <BsWhatsapp size={25} color="#25D366" /> },
];
export const SKILLS = [
  {
    img: "/images/skills/nextjs.png",
    title: "NextJS"
  },
  {
    img: "/images/skills/react.png",
    title: "React JS"
  },
  {
    img: "/images/skills/typescript.png",
    title: "Typescript"
  },
  {
    img: "/images/skills/javascript.png",
    title: "Javascript"
  },
  {
    img: "/images/skills/python.png",
    title: "Python"
  },
  {
    img: "/images/skills/fastApi.png",
    title: "FastAPI"
  },
  {
    img: "/images/skills/node.png",
    title: "Node JS"
  },
  
  {
    img: "/images/skills/tensorflow.svg",
    title: "TensorFlow"
  },
  {
    img: "/images/skills/pandas.png",
    title: "Pandas"
  },
  {
    img: "/images/skills/numpy.svg",
    title: "Numpy"
  },
  {
    img: "/images/skills/postgresql.png",
    title: "PostgreSQL"
  },
  {
    img: "/images/skills/mongodb.png",
    title: "Mongo DB"
  },
  {
    img: "/images/skills/sql.png",
    title: "SQL"
  },
  
  {
    img: "/images/skills/sentinelHub.png",
    title: "Sentinel Hub"
  },
  {
    img: "/images/skills/tailwind.png",
    title: "Tailwind"
  },
  {
    img: "/images/skills/css.png",
    title: "CSS"
  },
  {
    img: "/images/skills/sass.png",
    title: "SCSS"
  },
  {
    img: "/images/skills/html.png",
    title: "HTML"
  },
  {
    img: "/images/skills/git.png",
    title: "GitHub"
  },
  {
    img: "/images/skills/linux.png",
    title: "Linux"
  },
  {
    img: "/images/skills/cpp.png",
    title: "CPP"
  },
]
export const EDUCATION_DATA = [
  {
    title: "Bachelor of Science in Computer Science",
    date: "2022-2026",
    location: "COMSATS University Islamabad (CUI), Lahore Campus",
    icon: React.createElement(LuGraduationCap),
    info: "Relevant Courses included Data Structures and Algorithms, Artificial Intelligence and Web Technologies.",
  },
  {
    title: "FSC (Pre Engineering)",
    date: "2020-2022",
    location: "Punjab Group of Colleges, Lahore",
    icon: React.createElement(LuGraduationCap),
    info: "Relevant Courses included Physics, Chemistry and Mathematics.",
  },
  {
    title: "Matriculation",
    date: "2007-2020",
    location: "Saint Anthony's High School, Lahore",
    icon: React.createElement(LuGraduationCap),
    info: "Completed secondary education with a focus on Science subjects.",
  },
]

export const EXPERIENCE_DATA: ExperienceProps[] = [
  {
    id: 'FearInsight',
    title: "Co-Founder & Tech Lead",
    company: "Fear Insight",
    label: 'FearInsight',
    period: "2024 - Present",
    details: [
      "Co-founded a hoodie clothing brand operating across the US and Australian markets.",
      "Managed the brand's digital presence, e-commerce setup, and online operations.",
      "Oversaw product development, marketing strategy, and cross-border business operations.",
    ]
  },
  {
    id: 'Freelancer',
    title: "Full Stack Web Developer",
    company: "Freelancer",
    label: 'Freelancer',
    period: "2024 - Present",
    details: [
      "Developed and delivered web applications and software solutions for clients across various domains.",
      "Built small-scale projects including websites and AI-integrated tools tailored to client needs.",
      "Assisted clients with technical problem solving and end-to-end project delivery.",
      "Managed client communication, deadlines, and project management independently.",
    ]
  },
  {
    id: 'TechmeSolutions',
    title: "Software Development Intern",
    company: "Techme Solutions",
    label: 'TechmeSolutions',
    period: "Jun 2025 - Aug 2025",
    duration: "3 months",
    details: [
      "Worked on digitizing property dealing and real estate management systems.",
      "Assisted in developing web-based solutions to streamline property transactions and listings.",
      "Collaborated with the development team on real-world software projects using full-stack technologies.",
    ]
  },
  {
    id: 'CallCenter',
    title: "Customer Support Representative",
    company: "Call Center",
    label: 'CallCenter',
    period: "Jun 2023 - Aug 2023",
    duration: "3 months",
    details: [
      "Resolved client queries efficiently in a fast-paced environment.",
      "Strengthened communication and problem-solving skills through daily client interactions.",
      "Collaborated with teams to ensure timely issue resolution and customer satisfaction.",
    ]
  },
]