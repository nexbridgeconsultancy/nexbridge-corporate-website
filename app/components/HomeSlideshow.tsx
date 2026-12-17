"use client";

import { useEffect, useState } from "react";
import "./home-slideshow-v055.css";

const slides = [
  { label: "Singapore skyline", className: "nb-slide-singapore" },
  { label: "Modern office environment", className: "nb-slide-office" },
  { label: "Corporate architecture", className: "nb-slide-architecture" },
];

export default function HomeSlideshow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const sync = () => { if(timer !== undefined) window.clearInterval(timer); timer = undefined; if(!paused && !preference.matches && !document.hidden) timer = window.setInterval(() => setActive(index => (index + 1) % slides.length),6500); };
    sync(); preference.addEventListener("change",sync); document.addEventListener("visibilitychange",sync);
    return () => { if(timer !== undefined) window.clearInterval(timer); preference.removeEventListener("change",sync); document.removeEventListener("visibilitychange",sync); };
  }, [paused]);
  return (
    <>
    <div className="nb-home-slideshow" aria-hidden="true">
      {slides.map((slide, index) => (
        <div key={slide.className} className={`nb-home-slide ${slide.className}${index === active ? " is-active" : ""}`} />
      ))}
      <div className="nb-home-slide-overlay" />
    </div>
    <button type="button" className="nb34-slideshow-control" onClick={()=>setPaused(value=>!value)}>{paused?"Resume slideshow":"Pause slideshow"}</button>
    </>
  );
}
