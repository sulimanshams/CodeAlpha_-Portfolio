'use client';

import { motion } from "framer-motion"; 
import E from "@/public/wwe.png"
import W from "@/public/e2.png"
import P from "@/public/P.png"
import B from "@/public/B.png"
import Q from "@/public/q.png"
import M from "@/public/Muisic.png"
import S from "@/public/Sinan.jpg"
import H from "@/public/HUV.jpg"
import T from "@/public/Tailor.jpg"
import EM from "@/public/ED.jpg"






import Image from "next/image";

const projects = [
  {
    id: 1,
    title: 'WasteSwift Admin Dashboard',
    subtitle: 'Waste Management System',
    description:
      'A comprehensive admin dashboard designed for WasteSwift, a waste management company in Kyrgyzstan. This platform streamlines coordination between customers and waste collection services, enabling efficient scheduling, tracking, and management of waste operations.',
    features: [
      'Customer & Company Coordination',
      'Waste Collection Scheduling',
      'Real-time Tracking & Management',
    ],
    image: W,
  },
  {
    id: 2,
    title: 'Edulin Management System',
    subtitle: 'Educational Platform',
    description:
      'A powerful educational management system developed for schools in Turkey. Edulin includes three dedicated admin dashboards for managing students, teachers, and school operations, improving efficiency and organization across the entire institution.',
    features: [
      'Student Management Dashboard',
      'Teacher & Staff Management',
      'School Administration System',
    ],
    image: E,
  },
   {
    id: 3,
    title: 'Personal Portfolio Website',
    subtitle: 'Frontend Developer Portfolio',
    description:
      'A sleek and responsive portfolio website showcasing my projects, skills, and experience. Designed with modern UI principles, smooth animations, and optimized performance.',
    features: [
      'Responsive Design',
      'Smooth Animations (Framer Motion)',
      'Modern UI/UX',
    ],
    image:P,
  },
  {
  id: 4,
  title: 'Bank Account Dashboard',
  subtitle: 'Advanced React Fintech App',
  description:
    'A modern banking dashboard built as a practice project using advanced React concepts. The application simulates a real-world fintech experience, allowing users to manage accounts, view balances, and track transactions in an intuitive interface.',
  
  features: [
    'Account Balance Management',
    'Transaction History Tracking',
    'State Management with Advanced React',
    'Reusable Component Architecture',
  ],

  image:B,
  live:"https://bank-account-ten.vercel.app"
},
{
  id: 5,
  title: 'React Quiz App',
  subtitle: 'Interactive Learning Platform',
  description:
    'An advanced interactive quiz application built with React, designed to provide a smooth and engaging learning experience. The project focuses on dynamic state management, reusable components, and real-time user interaction.',
  features: [
    'Dynamic Question Rendering',
    'State Management with React Hooks',
    'Real-time Score Tracking',
    'Interactive UI Feedback',
  ],
  image: Q,
    live: "https://react-quiz-olive-eight.vercel.app"
},
{
  id: 6,
  title: 'Music Play',
  subtitle: 'Modern Music Player Experience',
  description:
    'A modern and fully responsive music player built to deliver a smooth and immersive listening experience. The project focuses on clean UI/UX design, seamless playback, and optimized performance across all devices.',
  features: [
    'Fully Responsive Design (Mobile, Tablet, Desktop)',
    'Smooth Music Playback Controls',
    'Modern UI with Clean User Experience',
    'Dynamic Track Management',
    'Optimized Performance & Fast Loading',
  ],
  image: M,
  live: "https://music-player2-beta.vercel.app"
},
{
    id: 7,
    title: "Edulin Mobile App",
    subtitle: "Educational Learning & School Management Platform",
    description:
      "A mobile educational application developed for a school platform in Turkey, connecting students with their schools, teachers, and classrooms. The application provides students with access to digital books, online exams, learning materials, and educational communication in one integrated platform.",
    features: [
      "Digital Books & Learning Materials",
      "Online Exams & Assessments",
      "Student & Teacher Connectivity",
      "School & Classroom Communication",
      "Integrated Learning Experience",
    ],
    image: EM,
  },
  {
    id: 8,
    title: "Sinan Construction Company",
    subtitle: "Corporate Website & Brand Identity",
    description:
      "Designed and developed a professional corporate website for Sinan Construction Company to establish its digital presence and strengthen its brand identity. The website presents the company's profile, construction services, and professional activities through a modern and responsive interface.",
    features: [
      "Professional Corporate Website",
      "Construction Services Presentation",
      "Brand Identity & Digital Presence",
      "Modern Responsive UI Design",
      "Professional Company Profile",
    ],
    image: S,
    live: "https://sinan-company.vercel.app/en"

  },
  {
    id: 9,
    title: "Human vs Machine",
    subtitle: "Interactive Human & Machine Performance Game",
    description:
      "Developed an interactive, game-like application that compares human performance with machine capabilities through different timed challenges. Users compete against automated systems in tasks such as sorting English vocabulary cards, exploring differences in speed and performance between humans and machines.",
    features: [
      "Human vs Machine Competition",
      "Interactive Timed Challenges",
      "English Vocabulary Card Sorting",
      "Automated Machine Performance",
      "Real-Time Performance Comparison",
    ],
    image: H,
    live: "https://h-vs-m.vercel.app"

  },
  {
    id: 10,
    title: "Tailor's Assistant",
    subtitle: "Tailoring Business Management & ERP System",
    description:
      "A comprehensive tailoring management system designed to digitize and streamline tailoring business operations. It covers the complete workflow, from customer registration and body measurements to order tracking, invoice generation, WhatsApp invoice sharing, financial management, debt tracking, and multi-branch administration.",
    features: [
      "Customer & Order Management",
      "Body Measurements Management",
      "Invoice Generation & WhatsApp Sharing",
      "Financial Records & Debt Tracking",
      "Multi-Branch Management",
    ],
    image: T,
    live:"https://tailor-shop-rho.vercel.app"
  },
];

export function Project() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="lab" className="py-24 px-4 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="mb-24 last:mb-0"
            >
              <div className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}>

                {/* TEXT */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="flex-1"
                >
                  <p className="text-purple-400 font-semibold text-sm mb-2">
                    {project.subtitle}
                  </p>
                  <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.features.map((feature) => (
                      <span
                        key={feature}
                        className="bg-purple-600/20 border border-purple-500/50 text-purple-300 px-4 py-2 rounded-full text-sm font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
                   onClick={() => window.open(project.live, "_blank")}
                  >
                    View Project
                  </button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex-1 w-full"
                >
                  <div className="relative h-64 sm:h-72 md:h-auto md:aspect-square overflow-hidden rounded-3xl border border-purple-500/30 bg-slate-900/80 shadow-[0_0_40px_rgba(168,85,247,0.12)] group cursor-pointer">

                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center w-full h-full opacity-100"
                    />

                    <div className="absolute inset-0 opacity-30 md:opacity-20 transition-opacity">
                      <div
                        className="h-full w-full"
                        style={{
                          backgroundImage:
                            'linear-gradient(rgba(168, 85, 247, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px)',
                          backgroundSize: '40px 40px',
                        }}
                      ></div>
                    </div>

                    <div onClick={() => window.open(project.live, "_blank")} className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition">
                      <p className="text-white font-semibold text-lg">
                        Project View
                      </p>
                    </div>

                  </div>
                </motion.div>

              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}