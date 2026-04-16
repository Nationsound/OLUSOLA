import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Projects from "./components/projects/Projects";
import Contact from "./components/contact/Contact";

export default function Home() {
  return (
    <div className="bg-black text-white">

      {/* Hero (already has background image) */}
      <Hero />

      {/* About - Soft Gradient + Texture Feel */}
      <section className="relative `bg-gradient-to-b` from-black via-[#0f1115] to-black">
        <div className="absolute inset-0 opacity-20 `bg-[radial-gradient(circle_at_top,_#959A4A,_transparent_60%)]`" />
        <div className="relative">
          <About />
        </div>
      </section>

      {/* Projects - Dark Glass + Grid Feel */}
      <section className="relative bg-[#0a0a0a]">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="relative">
          <Projects />
        </div>
      </section>

      {/* Contact - Glow + Focus Section */}
      <section className="relative `bg-gradient-to-br` from-black via-[#111] to-[#1a1a1a]">
        <div className="absolute inset-0 opacity-20 `bg-[radial-gradient(circle_at_center,_#959A4A,_transparent_70%)]`" />
        <div className="relative">
          <Contact />
        </div>
      </section>

    </div>
  );
}