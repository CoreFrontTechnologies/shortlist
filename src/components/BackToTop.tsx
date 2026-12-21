"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed right-5 bottom-5 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-strong bg-parchment-light text-ink shadow-md transition-all hover:bg-espresso hover:text-parchment"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
