"use client";

import { useEffect } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiMysql,
  SiGooglecloud,
  SiNetlify,
  SiVercel,
  SiGit,
  SiGithub,
  SiNpm,
  SiBootstrap,
  SiGreensock,
  SiVite,
} from "react-icons/si";

const skills = [
  { title: "React", color: "bg-cyan-800", icon: <SiReact size={20} /> },
  { title: "Next.js", color: "bg-neutral-900", icon: <SiNextdotjs size={20} /> },
  { title: "Tailwind CSS", color: "bg-cyan-600", icon: <SiTailwindcss size={20} /> },
  { title: "JavaScript", color: "bg-yellow-500", icon: <SiJavascript size={20} /> },
  { title: "HTML", color: "bg-orange-700", icon: <SiHtml5 size={20} /> },
  { title: "CSS", color: "bg-blue-700", icon: <SiCss3 size={20} /> },
  { title: "MySQL", color: "bg-sky-900", icon: <SiMysql size={20} /> },
  { title: "Google Cloud", color: "bg-blue-800", icon: <SiGooglecloud size={20} /> },
  { title: "Netlify", color: "bg-teal-600", icon: <SiNetlify size={20} /> },
  { title: "Vercel", color: "bg-neutral-800", icon: <SiVercel size={20} /> },
  { title: "Git", color: "bg-red-600", icon: <SiGit size={20} /> },
  { title: "GitHub", color: "bg-gray-800", icon: <SiGithub size={20} /> },
  { title: "NPM", color: "bg-red-500", icon: <SiNpm size={20} /> },
  { title: "Bootstrap", color: "bg-indigo-700", icon: <SiBootstrap size={20} /> },
  { title: "GSAP", color: "bg-lime-600", icon: <SiGreensock size={20} /> },
  { title: "Vite", color: "bg-purple-600", icon: <SiVite size={20} /> },
];

const Skills = () => {
  useEffect(() => {
    const sr = require("scrollreveal").default;
    sr().reveal(".skills-heading", {
      origin: "top",
      distance: "40px",
      duration: 1500,
      delay: 200,
    });
    sr().reveal(".skill-pill", {
      interval: 100,
      distance: "20px",
      origin: "bottom",
      duration: 1200,
    });
  }, []);

  return (
    <section id="skills" className="py-20 px-4 md:px-10 bg-black text-white">
      <h2 className="skills-heading text-center text-4xl font-bold mb-10">
        ✨ Beyond the <span className="text-yellow-400">Code</span>
      </h2>
      <p className="text-center text-lg text-gray-300 mb-10">
        Explore my skills as a full-stack developer.
      </p>

      {/* Skill Pills */}
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, index) => (
          <div
            key={index}
            className={`skill-pill cursor-target flex items-center gap-2 text-white px-4 py-2 rounded-full ${skill.color} border border-white/10 shadow-md hover:scale-105 transition`}
          >
            {skill.icon}
            <span className="text-sm font-medium">{skill.title}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
