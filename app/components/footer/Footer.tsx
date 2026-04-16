"use client";

import Link from "next/link";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white border-t border-white/10 py-8 px-6">
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Text */}
        <p className="text-gray-400 text-sm text-center md:text-left">
          © 2025 Olusola Oguntuase Adebayo. All rights reserved.
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-5 text-xl">
          <Link
            href="https://x.com/NationSound4"
            target="_blank"
            className="hover:text-sky-400 transition"
          >
            <FaTwitter />
          </Link>

          <Link
            href="https://github.com/Nationsound"
            target="_blank"
            className="hover:text-gray-300 transition"
          >
            <FaGithub />
          </Link>

          <Link
            href="https://www.linkedin.com/in/olusola-oguntuase-779069353/"
            target="_blank"
            className="hover:text-blue-400 transition"
          >
            <FaLinkedin />
          </Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;