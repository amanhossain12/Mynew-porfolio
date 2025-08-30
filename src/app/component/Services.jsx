"use client";

import { useEffect } from "react";
import MagicBento from "@/app/Components/MagicBento/MagicBento"; 
import StarBorder from "@/app/Animations/StarBorder/StarBorder";
import {
  FiCode,
  FiGlobe,
  FiShoppingCart,
  FiPenTool,
  FiCpu,
  FiLock,
  FiBarChart2,
  FiLayers,
} from "react-icons/fi";

const services = [
  {
    icon: <FiCode size={24} />,
    title: "Custom Software Development",
    desc: "Tailored solutions to meet your unique business requirements, leveraging the latest technologies and best practices.",
  },
  {
    icon: <FiGlobe size={24} />,
    title: "Web Application Development",
    desc: "Cutting-edge web applications that deliver engaging user experiences and seamless functionality.",
  },
  {
    icon: <FiShoppingCart size={24} />,
    title: "E-commerce Development",
    desc: "Robust and scalable e-commerce platforms that drive sales and enhance customer loyalty.",
  },
  {
    icon: <FiPenTool size={24} />,
    title: "UI/UX Designing",
    desc: "Visually appealing and user-friendly interfaces that optimize the overall customer experience.",
  },
  {
    icon: <FiCpu size={24} />,
    title: "AI Integration",
    desc: "Leverage the power of artificial intelligence to automate workflows, enhance decision-making, and deliver personalized experiences.",
  },

  {
    icon: <FiBarChart2 size={24} />,
    title: "Data Analytics and Business Intelligence",
    desc: "Unlock valuable insights from your data to drive informed decision-making and achieve your business goals.",
  },
  {
    icon: <FiLayers size={24} />,
    title: "Microservices Architecture",
    desc: "Modular and scalable microservices architecture for efficient, maintainable, and highly available applications.",
  },
];

const Services = () => {
  useEffect(() => {
    
   
    const sr = require("scrollreveal").default;
    sr().reveal(".services-heading", {
      origin: "top",
      distance: "40px",
      duration: 1200,
      delay: 100,
    });
   
    sr().reveal(".card", { 
      interval: 200,
      origin: "bottom",
      distance: "50px",
      duration: 1500,
    });
  }, []);

  return (
    <section className="py-20 px-4 md:px-10 bg-black text-white">
      
      <h2 className="services-heading text-center text-6xl font-bold mb-4 tracking-tight">
        SERVICES
      </h2>
      <p className="text-center max-w-3xl mx-auto text-gray-400 text-sm mb-16 uppercase font-semibold tracking-wide">
        Exceptional value alert! Our services are priced to move. Secure your spot before our upcoming rate adjustment...
      </p>

      {/* আপনার সার্ভিস ডেটা দিয়ে MagicBento রেন্ডার করুন */}
      
      <MagicBento 
      
        cards={services} 
        enableTilt={true} 
        enableMagnetism={false}
        textAutoHide={false}
      />
    
    </section>
  );
};

export default Services;