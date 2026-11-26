"use client";

import { useEffect, useRef, useState } from "react";

const WORDS = [
  "Great",
  "coffee",
  "should",
  "feel",
  "considered,",
  "accessible",
  "and",
  "worth",
  "slowing",
  "down",
  "for",
  "every",
  "morning.",
];

export function TaglineReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    let timer: ReturnType<typeof setInterval> | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setActiveCount(WORDS.length);
            observer.disconnect();
            return;
          }
          timer = setInterval(() => {
            setActiveCount((prev) => {
              if (prev >= WORDS.length) {
                if (timer) clearInterval(timer);
                return prev;
              }
              return prev + 1;
            });
          }, 95);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="bg-[#FAF8F3] py-20 sm:py-28 border-y border-[#292019]/10"
      aria-label="Brand statement"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#C96D43] mb-6">
          ROAST / BREW / REPEAT.
        </p>
        <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.2] tracking-tight">
          {WORDS.map((word, index) => {
            const visible = index < activeCount;
            return (
              <span
                key={`${word}-${index}`}
                className={`inline-block mr-[0.26em] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:text-[#292019] ${
                  visible ? "text-[#292019]" : "text-[#292019]/25"
                }`}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
