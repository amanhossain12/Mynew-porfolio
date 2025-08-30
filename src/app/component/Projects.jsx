"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const projects = [
  {
    title: "Gab Lab Cooking Website",
    description:
      "Interactive cooking platform with recipes and culinary tips in a sleek, responsive design.",
    image: "/Gab.webp",
    link: "https://gab-lab.vercel.app/",
  },
  {
    title: "Adventure",
    description:
      "Adventure-themed website with modern UI, responsive design, and smooth interactive animations.",
    image: "/advanture.png",
    link: "https://advanture-one.vercel.app/",
  },
  {
    title: "Auto Mobile Shop",
    description:
      "Modern automobile shop website with clean UI, product catalog, and seamless browsing experience.",
    image: "/landing.png",
    link: "https://landing-page-aman-1.netlify.app/",
  },
  {
    title: "White-L",
    description:
      "Professional digital solutions platform with sleek design and responsive interface.",
    image: "/white.png",
    link: "https://white-l.vercel.app/",
  },
];

export default function ProjectSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, stagger: 0.2, duration: 1, ease: "power3.out" }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleViewProject = (url) => {
    window.open(url, "_blank");
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-28 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="text-center mb-20 md:mb-28">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
            Featured{" "}
            <span className="bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="mt-4 md:mt-6 text-gray-400 max-w-3xl mx-auto text-base sm:text-lg">
            A selection of my projects with creative layouts, interactive design,
            and modern aesthetics.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12">
          {projects.map((project, i) => (
            <div
              key={i}
              className="project-card cursor-target group relative rounded-3xl overflow-hidden shadow-lg shadow-black/40 bg-gray-900 transition-transform duration-500 hover:scale-105"
            >
              <div className="relative h-72 sm:h-80 md:h-96">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover rounded-3xl transform transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay for lg+ */}
                <div className="absolute inset-0 bg-black/50 opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 rounded-3xl">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 cursor-target">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm sm:text-base mb-4 cursor-target">
                    {project.description}
                  </p>
                  <button
                    onClick={() => handleViewProject(project.link)}
                    className="hidden lg:inline-block cursor-target px-6 py-2 bg-pink-600 text-sm rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
                  >
                    View Project
                  </button>
                </div>
              </div>

              {/* Button & content below image for sm/md */}
              <div className="mt-4 lg:hidden bg-gray-800 rounded-2xl p-4 shadow-md">
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white cursor-target">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base mb-4 cursor-target">
                  {project.description}
                </p>
                <button
                  onClick={() => handleViewProject(project.link)}
                  className="w-full sm:w-auto block px-6 py-2 bg-pink-600 text-sm sm:text-base rounded-full shadow-lg hover:scale-105 transition-transform duration-300 cursor-target"
                >
                  View Project
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
