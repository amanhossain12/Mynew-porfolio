"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRef } from "react";

const imageVariant = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.2, ease: "easeInOut" },
  },
};

const contentVariant = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.2, delay: 0.3, ease: "easeInOut" },
  },
};

const About = () => {
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 30;
    containerRef.current.style.transform = `translate(${x}px, ${y}px) scale(1.03)`;
  };

  const handleMouseLeave = () => {
    containerRef.current.style.transform = `translate(0px, 0px) scale(1)`;
  };

  return (
    <section
      id="about"
      className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-neutral-900 via-zinc-800 to-black text-white overflow-hidden px-4 sm:px-6 py-12 gap-10"
    >
      {/* Background Text */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 0.05, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute z-0 text-center top-8 justify-center pointer-events-none"
      >
        <h2 className="text-[10vw] font-extrabold uppercase">About Me</h2>
      </motion.div>

      {/* Magnetic Photo */}
      <motion.div
        variants={imageVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        ref={containerRef}
        className="about-img flex-1 flex justify-center md:justify-start transition-transform duration-300 will-change-transform md:ml-[200px]"
      >
        <div className="rounded-2xl cursor-target shadow-xl border border-white/10 backdrop-blur-md overflow-hidden w-[280px] sm:w-[300px] md:w-[350px]">
          <Image
            src="/aman.jpg"
            alt="About Me"
            width={350}
            height={350}
            className="rounded-2xl object-cover w-full h-full"
          />
        </div>
      </motion.div>

      {/* About Content */}
      <motion.div
        variants={contentVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="about-content flex-1 px-2 md:-translate-x-40"
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          About <span className="text-gray-400">Me</span>
        </h2>
        <h3 className="text-base sm:text-lg font-semibold mb-2 text-white">
          Frontend Web Developer
        </h3>
        <p className="text-sm sm:text-base leading-relaxed text-white/90">
          Hi, I'm Sk Aman Hossain. I completed my B.Tech degree from the University of Engineering and Management, Kolkata.
          <br />
          I’m a passionate and detail-oriented Frontend Developer with a strong love for crafting intuitive and engaging UI/UX experiences. Beyond coding, I’m also into sports and gaming!
        </p>
      </motion.div>
    </section>
  );
};

export default About;
