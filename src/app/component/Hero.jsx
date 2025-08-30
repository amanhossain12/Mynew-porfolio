"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  FiHome,
  FiBriefcase,
  FiMail,
  FiEdit2,
  FiVideo,
} from "react-icons/fi";


const Hero = () => {
  const avatarRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMouseMove = (e) => {
    const rect = avatarRef.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;

    x.set(offsetX * 0.1);
    y.set(offsetY * 0.1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-900 via-zinc-800 to-black text-white overflow-hidden px-4">
      {/* === Custom Cursor Target Script === */}
      

      {/* Top Left Button */}
      <button className="cursor-target absolute top-4 left-4 sm:top-6 sm:left-6 bg-black/80 border border-neutral-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm rounded-md hover:bg-white hover:text-black transition-all duration-300 z-10">
        BOOK A CALL
      </button>

     {/* Social Links Top Right */}
<div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex gap-3 sm:gap-6 uppercase text-xs sm:text-sm font-semibold tracking-wide z-10">
  <a
    href="https://github.com/amanhossain12"
    target="_blank"
    rel="noopener noreferrer"
    className="cursor-target hover:text-yellow-400"
  >
    GH
  </a>
  <a
    href="https://www.linkedin.com/in/skamanhossain/"
    target="_blank"
    rel="noopener noreferrer"
    className="cursor-target hover:text-yellow-400"
  >
    LN
  </a>
  <a
    href="https://twitter.com/yourusername"
    target="_blank"
    rel="noopener noreferrer"
    className="cursor-target hover:text-yellow-400"
  >
    TW
  </a>
  
  
</div>


      {/* Background Text */}
      <motion.div
        initial={{ opacity: 0, y: -60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute z-0 text-center -translate-y-24"
      >
        <h1 className="font-clash-display text-[15vw] sm:text-[10rem] md:text-[14rem] font-semibold leading-[0.8] text-gray-200">
          Sk Aman
          <br />
          Hossain
        </h1>
      </motion.div>

      {/* Avatar with Magnetic Effect */}
      <motion.div
        ref={avatarRef}
        style={{ x: springX, y: springY }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="cursor-target z-10 rounded-2xl overflow-hidden translate-y-20 shadow-lg border border-white/10 bg-white/5 backdrop-blur-md"
      >
        <Image
          src="/avatar-removebg-preview.png"
          alt="Avatar"
          width={220}
          height={220}
          className="rounded-2xl object-cover w-[180px] h-[180px] sm:w-[220px] sm:h-[220px]"
        />
      </motion.div>

      {/* Bottom Buttons */}
      <div className="absolute bottom-24 sm:bottom-20 flex items-center justify-center gap-3 sm:gap-4 bg-black/60 px-4 sm:px-6 py-2 sm:py-3 rounded-xl backdrop-blur-md border border-white/10 text-sm sm:text-base z-10">
        <FiHome className="cursor-target hover:text-yellow-400 cursor-pointer" />
        <FiBriefcase className="cursor-target hover:text-yellow-400 cursor-pointer" />
        <FiMail className="cursor-target hover:text-yellow-400 cursor-pointer" />
        <FiEdit2 className="cursor-target hover:text-yellow-400 cursor-pointer" />
        <FiVideo className="cursor-target hover:text-yellow-400 cursor-pointer" />
      </div>

      {/* Bottom Text */}
      <div className="absolute bottom-6 w-full flex flex-col md:flex-row justify-between items-center px-4 sm:px-6 md:px-10 text-xs sm:text-sm md:text-base text-neutral-300 gap-3 sm:gap-0 z-10">
        <div className="text-center md:text-left max-w-xs sm:max-w-sm">
          <p>
            Full Stack Engineer and Web Developer,
            <br />
            prev at <span className="underline underline-offset-4">Metageeks</span>
          </p>
        </div>
        <div className="text-center md:text-right max-w-xs sm:max-w-sm hidden md:block">
          <p>
            Focused on both Interfaces and Back-end systems,
            <br /> working remotely from Kolkata, India
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
