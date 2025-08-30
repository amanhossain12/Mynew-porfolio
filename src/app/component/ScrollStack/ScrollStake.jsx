// ScrollStack.jsx
"use client";
import React from "react";

const ScrollStack = ({ children }) => {
  return (
    <div className="relative w-full overflow-hidden bg-black text-white">
      {children}
    </div>
  );
};

export default ScrollStack;
