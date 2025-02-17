"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "Glory Realms Teens Ministry",
    imageSrc: "/images/massaih.png",
    link: "https://messiahslove.vercel.app/",
    description:
      "An event page that allows users to register and learn more about the event.",
    technologies: "HTML, CSS",
  },
  {
    title: "The Ambassadors' Church",
    imageSrc: "/images/pro.png",
    link: "https://example.com/project-ambassadors",
    description: "LFF Ambassadors' Assemble Church website.",
    technologies: "Next.js, Tailwind CSS",
  },
  {
    title: "Fiyin Wed Ayo",
    imageSrc: "/images/wed.png",
    link: "https://fiyin-ayo.vercel.app/",
    description:
      "A simple wedding landing page with event details and countdown.",
    technologies: "TypeScript, css",
  },
];

const ProjectsPage: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="min-h-screen bg-gray-900 py-20"
    >
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-bold text-center mb-12 text-white">
          My Projects
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
            >
              <div className="relative w-full h-48">
                <Image
                  src={project.imageSrc}
                  alt={project.title}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-t-lg"
                />
              </div>
              <div className="p-5">
                <h2 className="text-2xl font-semibold text-white mb-2">
                  {project.title}
                </h2>
                <p className="text-gray-400 mb-3">{project.description}</p>
                <span className="text-sm text-green-400 block mb-4">
                  {project.technologies}
                </span>
                <Link href={project.link}>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-md w-full hover:bg-blue-500 transition">
                    Visit Website
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default ProjectsPage;
