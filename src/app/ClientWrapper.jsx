"use client";

import { useState } from "react";
import SmoothScrollWrapper from "@/app/component/SmoothScrollWrapper/SmoothScrollWrapper";
import PageTransition from "@/app/component/PageTransition";

export default function ClientWrapper({ children }) {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Preloader / Page Transition */}
      {loading && <PageTransition onComplete={() => setLoading(false)} />}

      {/* Main Content */}
      {!loading && <SmoothScrollWrapper>{children}</SmoothScrollWrapper>}
    </>
  );
}
