"use client";

import { useEffect, useState } from "react";
import { slides } from "@/lib/site";

export function Stage() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="stage" aria-label="Where Architecture Becomes Art">
      <div className="stage-slides" aria-hidden="true">
        {slides.map((slide, i) => (
          <img key={slide.src} className={i === index ? "is-on" : undefined} src={slide.src} alt={slide.alt} />
        ))}
      </div>
      <div className="stage-copy">
        <h1>Where Architecture Becomes Art</h1>
        <div />
      </div>
    </section>
  );
}
