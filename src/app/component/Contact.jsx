"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FiSend, FiMail } from "react-icons/fi";
import { FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [requirements, setRequirements] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, requirements });
    alert("Form Submitted!");
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-neutral-900 via-zinc-800 to-black flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden text-white">
      {/* Heading */}
      <motion.h1
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-6xl md:text-7xl font-extrabold text-center mb-16 tracking-tight bg-gradient-to-r from-gray-300 to-white bg-clip-text text-transparent"
      >
        Let’s Connect
      </motion.h1>

      <div className="max-w-6xl w-full flex flex-col md:flex-row gap-12 items-center relative z-10">
        {/* Left Section */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex-1 text-center md:text-left"
        >
          <h2 className="text-4xl font-bold leading-snug mb-6">
            Let’s talk about <br />{" "}
            <span className="bg-gradient-to-r from-gray-400 to-white bg-clip-text text-transparent">
              your next project
            </span>
          </h2>
          <p className="mb-8 text-gray-300 max-w-md">
            Whether it’s a new idea, collaboration, or just a hello — drop me a
            message and let’s create something amazing together!
          </p>

          {/* Social Buttons */}
          <div className="flex gap-4 justify-center md:justify-start">
            <a
              href="https://instagram.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/10 text-white px-5 py-2.5 rounded-full text-sm hover:bg-pink-500 transition-all shadow-md cursor-target"
            >
              <FaInstagram /> Instagram
            </a>
            <a
              href="https://www.linkedin.com/in/skamanhossain/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/10 text-white px-5 py-2.5 rounded-full text-sm hover:bg-blue-600 transition-all shadow-md cursor-target"
            >
              <FaLinkedin /> Linkedin
            </a>
          </div>
        </motion.div>

        {/* Right Section (Form) */}
        <motion.form
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="flex-1 bg-white/5 backdrop-blur-xl text-white p-10 rounded-2xl shadow-2xl space-y-8 border border-white/10"
        >
          {/* Email */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative group"
          >
            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-pink-400 transition-colors" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="peer w-full pl-12 pr-4 py-4 bg-white/10 rounded-lg outline-none text-sm text-white placeholder-transparent border border-white/10 focus:border-pink-500 focus:ring-2 focus:ring-pink-500/40 transition-all"
              placeholder="Your email address"
              required
            />
            <label className="absolute left-12 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-sm peer-placeholder-shown:-translate-y-1/2 peer-focus:top-2 peer-focus:text-xs peer-focus:text-pink-400">
              Your email address
            </label>
          </motion.div>

          {/* Requirements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative group"
          >
            <textarea
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              className="peer w-full p-4 bg-white/10 rounded-lg outline-none text-sm text-white placeholder-transparent min-h-[160px] border border-white/10 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/40 transition-all"
              placeholder="Tell me about your project..."
              required
            />
            <label className="absolute left-4 top-6 text-gray-400 text-sm transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-purple-400">
              Tell me about your project...
            </label>
          </motion.div>

          {/* Submit Button */}
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 40px rgba(236,72,153,0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 py-4 rounded-lg font-medium text-white shadow-lg transition-all cursor-target"
          >
            Send Message <FiSend />
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
