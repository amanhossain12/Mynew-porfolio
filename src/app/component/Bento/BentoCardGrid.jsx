"use client";

import { forwardRef } from "react";

const BentoCardGrid = forwardRef(({ children, className = "" }, ref) => {
  return (
    <div ref={ref} className={`w-full h-full ${className}`}>
      {children}
    </div>
  );
});

BentoCardGrid.displayName = "BentoCardGrid";
export default BentoCardGrid;
