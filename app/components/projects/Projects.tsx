"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "Project One",
    description:
      "A scalable and responsive blog website for news, entertainment, and styles using React and Node.js.",
    imgSrc: "/images/MNB.PNG",
    demoLink: "https://www.mynationblog.fun",
    githubLink: "https://github.com/Nationsound/My-Nation-Blog",
  },
  {
    title: "Project Two",
    description:
      "A portfolio website with responsive layout and smooth animations.",
    imgSrc: "/images/Omowumi.PNG",
    demoLink: "https://github.com/Nationsound/Omowumi-Portfolio",
    githubLink: "https://github.com/Nationsound/Omowumi-Portfolio",
  },
  {
    title: "Project Three",
    description:
      "A creative platform for scalable cloud infrastructure integrated with backend APIs.",
    imgSrc: "/images/olatinn.PNG",
    demoLink: "https://www.olatinnlimited.com",
    githubLink: "https://github.com/Nationsound/OLATINN",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center text-[#959A4A] mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          My Projects
        </motion.h2>

        {/* Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-md"
            >
              {/* Image */}
              <div className="relative w-full h-52">
                <Image
                  src={project.imgSrc}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-5 space-y-3">
                <h3 className="text-lg font-semibold">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Links */}
                <div className="flex gap-4 pt-2">
                  <a
                    href={project.demoLink}
                    target="_blank"
                    className="px-4 py-2 bg-[#959A4A] text-black text-sm rounded-lg hover:bg-violet-600 hover:text-white transition"
                  >
                    Live Demo
                  </a>

                  <a
                    href={project.githubLink}
                    target="_blank"
                    className="px-4 py-2 border border-white/20 text-sm rounded-lg hover:bg-white hover:text-black transition"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;