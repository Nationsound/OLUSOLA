"use client";

import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center text-white overflow-hidden">
      
      {/* Background Image */}
      <Image
        src="/images/hero-bg.jpg" // put your image in /public
        alt="Hero Background"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Hi, I am Olusola Adebayo Oguntuase
        </h1>

        <h4 className="mt-4 text-lg md:text-2xl text-[#959A4A] font-medium">
          Full-Stack Developer | UX/UI Designer
        </h4>

        <p className="mt-4 text-gray-300 text-base md:text-lg">
          A passionate web developer specializing in Next.js, React, Node.js and modern web technologies.
        </p>

        <Link
          href="#projects"
          className="inline-block mt-6 px-6 py-3 bg-[#959A4A] text-black font-semibold rounded-lg hover:bg-violet-600 hover:text-white transition duration-300"
        >
          View My Work
        </Link>
      </div>

      {/* Decorative SVG */}
      <div className="absolute bottom-10 right-10 z-10 opacity-70">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          className="w-20 h-20"
        >
          <circle cx="50" cy="50" r="40" stroke="white" strokeWidth="3" fill="#959A4A" />
        </svg>
      </div>

    </section>
  );
};

export default Hero;