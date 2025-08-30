"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollAnimator() {
  useEffect(() => {
    // Hero Section Elements
    const hero = document.querySelector("#hero-section");
    const heroItems = hero.querySelectorAll(".hero-item");

    // Slow staggered Hero animation
    gsap.to(heroItems, {
      y: -250,
      rotationX: 6,
      rotationY: 6,
      transformOrigin: "center center",
      stagger: 0.15,        // slightly slower stagger
      ease: "power1.out",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1.5,          // slow scroll sync
      },
    });

    // All other sections slow slide + scale
    const sections = document.querySelectorAll("section");

    sections.forEach((sec) => {
      gsap.fromTo(
        sec,
        { y: 150, scale: 0.98, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: "power2.out",
          duration: 1.5,       // slower animation
          scrollTrigger: {
            trigger: sec,
            start: "top 85%",
            end: "top 50%",
            scrub: 1.5,         // smooth slow transition
          },
        }
      );
    });

    // Hero background parallax slow
    gsap.to(hero, {
      backgroundPosition: "50% 35%",
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1.5,           // slower parallax
      },
    });
  }, []);

  return null;
}
