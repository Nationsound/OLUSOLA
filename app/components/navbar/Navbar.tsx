"use client";

import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">
      
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo / Brand */}
        <Link
          href="/"
          className="text-lg md:text-xl font-bold text-[#959A4A] hover:opacity-80 transition"
        >
          Olusola Adebayo
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6 text-sm md:text-base">
          <Link
            href="#about"
            className="text-gray-300 hover:text-white transition"
          >
            About
          </Link>

          <Link
            href="#projects"
            className="text-gray-300 hover:text-white transition"
          >
            Projects
          </Link>

          <Link
            href="#contact"
            className="text-gray-300 hover:text-white transition"
          >
            Contact
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;