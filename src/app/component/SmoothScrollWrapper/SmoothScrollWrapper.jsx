// src/app/component/SmoothScrollWrapper.jsx
"use client";

import useLenis from "@/app/utils/UseLenis";

export default function SmoothScrollWrapper({ children }) {
  useLenis();
  return <>{children}</>;
}
