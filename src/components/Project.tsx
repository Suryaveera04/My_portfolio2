import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';
import mitsWebsiteImg from '../assets/images/mits-website.png';
import vasraAiImg from '../assets/images/vasra-ai.png';
import mitsCmsImg from '../assets/images/mits-cms.png';
import fullstackTrackerImg from '../assets/images/fullstack-tracker.jpg';
import aiVoiceChatbotImg from '../assets/images/ai-voice-chatbot.jpg';
import mock06 from '../assets/images/mock06.png';
import mock07 from '../assets/images/mock07.png';
import mock08 from '../assets/images/mock08.png';
import mock09 from '../assets/images/mock09.png';
import mock10 from '../assets/images/mock10.png';
import '../assets/styles/Project.scss';

interface ProjectItem {
    title: string;
    description: string;
    image: string;
    liveUrl?: string;
    githubUrl: string;
    tech: string[];
}

const projects: ProjectItem[] = [
    {
        title: "MITS Deemed to be University Website",
        description: "Official university web platform built with 20+ reusable React components, integrating backend REST APIs across 10+ dynamic pages, mobile-first architecture, and build-time static HTML pre-rendering for 300+ canonical SEO routes.",
        image: mitsWebsiteImg,
        liveUrl: "https://mits.edu",
        githubUrl: "https://github.com/Suryaveera04/mits-website",
        tech: ["React.js", "TypeScript", "Tailwind CSS", "Vite", "Node SSR", "Laravel"],
    },
    {
        title: "VASRĀ AI – AI E-Commerce & Virtual Try-On",
        description: "Full-stack AI commerce platform integrating LLM conversational reasoning (NVIDIA Nemotron-70B), photorealistic virtual try-on (FLUX.1-dev), real-time 3D visualization with Three.js, merchant analytics, and HMAC-SHA256 verified idempotent payments.",
        image: vasraAiImg,
        githubUrl: "https://github.com/Suryaveera04/VASRA_AI",
        tech: ["React", "TypeScript", "Node.js", "MongoDB", "Three.js", "LLM & VTON"],
    },
    {
        title: "MITS CMS Portal – Department CMS",
        description: "Full-stack, role-based Content Management System (Faculty, HOD, Admin) built for MITS to manage faculty profiles, departmental events, MoUs, publications, patents, and placements with approval workflows and a public REST API.",
        image: mitsCmsImg,
        liveUrl: "https://aicampus.mits.ac.in/mits-cms/index.html",
        githubUrl: "https://github.com/Suryaveera04/Mits_CMS_Portal",
        tech: ["React 19", "PHP 8.2", "MySQL", "REST API", "MSAL Auth"],
    },
    {
        title: "MITS Results Management System",
        description: "Scalable queue-based result portal supporting 1,000+ concurrent users with 99% uptime. Designed REST APIs and optimized database queries (35% faster response) with Docker and Kubernetes horizontal scaling.",
        image: mock06,
        liveUrl: "https://mits-results-msv.netlify.app/",
        githubUrl: "https://github.com/Suryaveera04/Results_portal",
        tech: ["React.js", "Node.js", "Redis", "Socket.io", "Docker", "Kubernetes"],
    },
    {
        title: "ScamShield – Real-Time AI Fraud Detection",
        description: "Real-time AI call fraud detection application supporting 8 languages that analyzes live audio streams for scam patterns and impersonation tactics to proactively protect users before fraud occurs.",
        image: mock07,
        liveUrl: "https://ai-fraud-detection-msv.netlify.app/",
        githubUrl: "https://github.com/Suryaveera04/AI-Fraud-Detection",
        tech: ["Python", "Machine Learning", "Real-Time Audio", "Web"],
    },
    {
        title: "FullStack Dev Tracker",
        description: "A 12-week, 252-hour structured full-stack learning dashboard covering 84 days across Frontend, Node.js, SQL/PostgreSQL, and PHP/Laravel with real-time streak tracking, built-in cheat sheets, and practice challenges.",
        image: fullstackTrackerImg,
        githubUrl: "https://github.com/Suryaveera04/fullstack_learning_tracker",
        tech: ["React 18", "Vite", "Tailwind CSS", "LocalStorage"],
    },
    {
        title: "AI Voice Chatbot (Groq API)",
        description: "Conversational AI assistant powered by Groq's Llama models featuring hands-free speech-to-text voice input with auto-send, text-to-speech playback controls, saved conversation history, and dark/light themes.",
        image: aiVoiceChatbotImg,
        githubUrl: "https://github.com/Suryaveera04/ai_chat_bhot_grok_api",
        tech: ["Node.js", "Express", "JavaScript", "Groq Llama API", "Web Speech API"],
    },
    {
        title: "Amigo's Chat – Real-Time Chat App",
        description: "Full-stack real-time messaging app built with React and Socket.io featuring custom JWT authentication, online/offline presence indicators, Cloudinary image uploads, Arcjet rate-limiting, and Zustand state management.",
        image: mock08,
        liveUrl: "https://amigo-glow-chat.lovable.app/",
        githubUrl: "https://github.com/Suryaveera04/Chat_app_React",
        tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "JWT"],
    },
    {
        title: "Weather App",
        description: "A clean weather web app built with React that displays real-time temperature and conditions for any city using an interactive search interface.",
        image: mock09,
        liveUrl: "https://weather-app-msv.netlify.app/",
        githubUrl: "https://github.com/Suryaveera04/Weather_app",
        tech: ["React", "JavaScript", "REST API", "CSS3"],
    },
    {
        title: "My Portfolio",
        description: "Personal developer portfolio built with React, TypeScript, Material UI, and SCSS featuring dark/light mode, career history timeline, project showcase, certificates modal, and EmailJS contact form.",
        image: mock10,
        liveUrl: "https://surya-portfolio-msv.netlify.app/",
        githubUrl: "https://github.com/Suryaveera04/My_portfolio2",
        tech: ["React", "TypeScript", "SCSS", "Material UI"],
    },
];

function Project() {
    return (
        <div className="projects-container" id="projects">
            <h1>Personal Projects</h1>
            <div className="projects-grid">
                {projects.map((project) => {
                    const primaryUrl = project.liveUrl || project.githubUrl;
                    return (
                        <div className="project" key={project.title}>
                            <a href={primaryUrl} target="_blank" rel="noreferrer">
                                <img src={project.image} className="zoom" alt={project.title} width="100%" />
                            </a>
                            <a href={primaryUrl} target="_blank" rel="noreferrer">
                                <h2>{project.title}</h2>
                            </a>
                            <div className="project-tech">
                                {project.tech.map((item) => (
                                    <span className="project-tech-tag" key={item}>{item}</span>
                                ))}
                            </div>
                            <p>{project.description}</p>
                            <div className="project-links">
                                {project.liveUrl && (
                                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="project-link-btn">
                                        <LaunchIcon fontSize="small" /> Live
                                    </a>
                                )}
                                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="project-link-btn">
                                    <GitHubIcon fontSize="small" /> Code
                                </a>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Project;
