"use client";
import { useEffect, useState } from "react";

export function MouseGlow() {
  const [position, setPosition] = useState({ x: -300, y: -300 });
  useEffect(() => {
    const move = (event: MouseEvent) => setPosition({ x: event.clientX, y: event.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div className="mouse-glow" style={{ transform: `translate(${position.x - 220}px, ${position.y - 220}px)` }} aria-hidden="true" />;
}
