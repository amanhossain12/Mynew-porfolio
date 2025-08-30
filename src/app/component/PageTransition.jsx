"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function PageTransition({ onComplete }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      if (onComplete) onComplete();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  // Panel variants
  const leftPanelVariants = {
    initial: { x: "-100%" },      // enter from left
    animate: { x: "0%", transition: { duration: 0.8, ease: "easeInOut" } },
    exit: { x: "100%", transition: { duration: 0.8, ease: "easeInOut" } }, // exit to right
  };

  const rightPanelVariants = {
    initial: { x: "100%" },       // enter from right
    animate: { x: "0%", transition: { duration: 0.8, ease: "easeInOut" } },
    exit: { x: "100%", transition: { duration: 0.8, ease: "easeInOut" } }, // exit to right
  };

  // Text animation
  const textVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1, ease: "easeInOut" } },
    exit: { opacity: 0, y: -50, scale: 0.8, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  // Sparkle effect
  const shineVariants = {
    hidden: { opacity: 0, rotate: -45 },
    visible: { opacity: 0.4, rotate: 0, transition: { duration: 1, repeat: Infinity, repeatType: "reverse" } },
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-r from-neutral-900 via-zinc-800 to-black overflow-hidden">
          {/* Left panel */}
          <motion.div
            className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-b from-neutral-800 via-zinc-700 to-neutral-900"
            variants={leftPanelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          />
          {/* Right panel */}
          <motion.div
            className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-b from-zinc-900 via-neutral-800 to-black"
            variants={rightPanelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          />

          {/* Text overlay */}
        <motion.h1
  className="relative text-white text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold z-10 tracking-tight text-center px-4"
  variants={textVariants}
  initial="hidden"
  animate="visible"
  exit="exit"
>
  Welcome
  <motion.span
    className="absolute top-0 left-0 w-full h-full bg-white opacity-20 mix-blend-screen"
    variants={shineVariants}
    initial="hidden"
    animate="visible"
  />
</motion.h1>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
