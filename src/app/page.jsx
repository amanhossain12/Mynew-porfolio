"use client";

import { useRef } from "react";
import Hero from "./component/Hero";
import About from "./component/About";
import ProjectSection from "./component/Projects";
import Skills from "./component/Skills";
import Services from "./component/Services";
import Contact from "./component/Contact";
import ScrollAnimator from "./component/ScrollAnimator";
import TargetCursor from "./component/Cursor.jsx/TargetCursor";


export default function HomePage() {
  const aboutRef = useRef(null);

  const scrollToAbout = () => {
    aboutRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative w-full h-full">
       <TargetCursor targetSelector=".cursor-target" />
       
      <ScrollAnimator />

      {/* Hero Section */}
      <div id="hero-section">
        <Hero onScrollNext={scrollToAbout} />
      </div>

      {/* About Section */}
      <div ref={aboutRef}>
        <About />
      </div>

      {/* Project Section */}
      <section>
        <ProjectSection />
      </section>

      {/* Skills Section */}
      <section>
        <Skills />
      </section>

      {/* Services Section */}
      <section>
        <Services />
      </section>

      {/* Contact Section */}
      <section>
        <Contact />
      </section>
    </main>
  );
}
