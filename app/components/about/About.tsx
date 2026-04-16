"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaSchool,
  FaUniversity,
} from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss } from "react-icons/si";
import { GiBookshelf } from "react-icons/gi";

const About = () => {
  return (
    <section id="about" className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Top Section */}
        <motion.div
          className="grid md:grid-cols-2 gap-10 items-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Image */}
          <div className="flex justify-center">
            <Image
              src="/images/main.JPG"
              width={300}
              height={300}
              alt="My Profile"
              className="rounded-2xl object-cover border-4 border-[#959A4A]"
              priority
            />
          </div>

          {/* Text */}
          <div className="space-y-5">
            <h2 className="text-3xl md:text-4xl font-bold text-[#959A4A]">
              About Me
            </h2>

            <p className="text-gray-300 leading-relaxed">
              Hi, I am{" "}
              <span className="font-bold text-blue-500">
                Olusola Adebayo Oguntuase
              </span>
              , a passionate web developer skilled in{" "}
              <strong>React, Next.js, Node.js, MongoDB and SQL</strong>.
              I build seamless user experiences and solve complex problems through code.
            </p>

            <p className="text-gray-400">
              My journey started with curiosity about how websites work, and now
              I specialize in modern frameworks like Next.js, React, HTML, CSS,
              and Node.js. When I am not coding, I love exploring new tech,
              contributing to open-source, and sharing knowledge.
            </p>

            <p className="text-gray-400">
              I do not just move pixels; I architect digital experiences that are 
              technically feasible and user-centered. With certifications in both 
              UX/UI Design and Full-Stack Web Development, I speak the language of 
              both users and compilers.
            </p>

            <p className="text-gray-400">
              My approach is rooted in Design Research and Innovation. 
              Whether I am collaborating with DYB Africa on high-impact contract projects or 
              building scalable platforms like Olatinn Limited or My Nation Blog, I prioritize the why {" "} before the how {" "}. 
              For Olatinn Limited, I transformed a vision for tech innovation into a high-performance 
              digital presence with a core focus on conversion-centered design and clean visual identity.
            </p>

            <p className="text-gray-400">
              Beyond coding, I am a music producer, mixing, and mastering
              engineer. I merge tech and sound design to deliver high-quality
              projects across web and music domains.
            </p>

            <p className="text-gray-400">
              With a unique blend of tech and music production skills, I am
              always exploring innovative solutions and ideas to push
              boundaries in both industries.That is, entertainment and technology.
            </p>
          </div>
        </motion.div>

        {/* Education */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-[#959A4A] mb-6">
            🎓 Education Background
          </h2>

          <div className="space-y-6">
            {[
              {
                icon: <FaSchool />,
                school: "St. Luke Anglican Primary School, Ikere-Ekiti",
                year: "Graduated 2001",
              },
              {
                icon: <FaSchool />,
                school: "Annunciation Boys Secondary School, Ikere-Ekiti",
                year: "Graduated 2007",
              },
              {
                icon: <FaUniversity />,
                school: "Kogi State University, Anyigba",
                year: "B.A. English & Literature (2015)",
              },
            ].map((edu, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="flex items-start gap-4 bg-white/5 p-4 rounded-lg border border-white/10"
              >
                <div className="text-[#959A4A] text-xl">{edu.icon}</div>
                <div>
                  <h4 className="font-semibold">{edu.school}</h4>
                  <p className="text-gray-400 text-sm">{edu.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Work Experience */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-[#959A4A] mb-4">
            Work Experience
          </h2>

          <h4 className="text-lg font-semibold mb-3">Full-Stack Developer</h4>

          <ul className="list-disc pl-6 space-y-2 text-gray-300">
            <li>Built scalable applications with React and Node.js.</li>
            <li>Integrated MongoDB and authentication systems.</li>
            <li>Created responsive dashboards and UI systems.</li>
            <li>Handled Git workflows and complex merge resolutions.</li>
            <li>Improved code quality using PR-based collaboration.</li>
          </ul>
        </div>

        {/* Projects */}
        <div className="mt-16">
          <h4 className="text-lg font-semibold mb-3 text-[#959A4A]">
            Notable Projects
          </h4>

          <ul className="list-disc pl-6 space-y-2 text-gray-300">
            <li>Portfolio with animations and responsive UI</li>
            <li>Song streaming platform with admin features</li>
            <li>Comment & rating system with backend APIs</li>
            <li>Logistics and e-commerce platforms</li>
            <li>A digital storefront that drives business results</li>
          </ul>
        </div>

        {/* Skills */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-[#959A4A] mb-6">
            My Skills
          </h3>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            {[
              { icon: <SiNextdotjs />, name: "Next.js" },
              { icon: <FaReact />, name: "React" },
              { icon: <SiTailwindcss />, name: "Tailwind" },
              { icon: <FaNodeJs />, name: "Node.js" },
            ].map((skill, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center gap-2 p-4 bg-white/5 rounded-xl border border-white/10"
              >
                <div className="text-2xl text-[#959A4A]">
                  {skill.icon}
                </div>
                <p className="text-sm">{skill.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Links */}
        <div className="mt-16 text-center">
          <h3 className="text-xl font-semibold mb-4">
            Find Me Online
          </h3>

          <div className="flex justify-center gap-6 text-gray-300">
            <a href="https://yourportfolio.com" target="_blank">Portfolio</a>
            <a href="https://github.com/Nationsound" target="_blank">GitHub</a>
            <a href="https://www.instagram.com/phonkey_n/" target="_blank">
              Music Work
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;