"use client";
import { motion } from "framer-motion";

const variants = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const ScrollStackItem = ({ children, delay = 0 }) => {
  return (
    <motion.section
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay }}
      className="min-h-screen flex items-center justify-center px-4"
    >
      {children}
    </motion.section>
  );
};

export default ScrollStackItem;
