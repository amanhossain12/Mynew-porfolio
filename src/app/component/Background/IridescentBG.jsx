"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useEffect, useState } from "react";
import * as THREE from "three";

const Blob = () => {
  const meshRef = useRef();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.3;
    meshRef.current.rotation.y = time * 0.4;

    meshRef.current.position.x += (mouse.x - meshRef.current.position.x) * 0.05;
    meshRef.current.position.y += (mouse.y - meshRef.current.position.y) * 0.05;
  });

  return (
    <mesh ref={meshRef} scale={3}>
      <icosahedronGeometry args={[1, 30]} />
      <meshStandardMaterial
        color="#2a2a2a"
        metalness={1}
        roughness={0.15}
        emissive="#0f0f0f"
        emissiveIntensity={0.5}
      />
    </mesh>
  );
};

const IridescentBG = () => {
  return (
    <div className="absolute inset-0 -z-10">
      {/* 3D Animated Blob */}
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        <Blob />
      </Canvas>

      {/* Noise & Blur Overlay */}
      <div className="absolute inset-0 backdrop-blur-[4px] pointer-events-none">
        <div className="w-full h-full opacity-10 mix-blend-overlay bg-[url('/noise.png')] bg-repeat"></div>
      </div>
    </div>
  );
};

export default IridescentBG;
