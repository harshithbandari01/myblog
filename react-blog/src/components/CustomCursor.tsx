"use client";
import { useEffect, useRef, useState, memo } from "react";

const NEON = "#8b4513";
const NEON_DARK = "rgba(0,0,0,0.45)";

function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only enable on devices with a mouse/fine pointer
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    setEnabled(true);

    const raw = { x: -200, y: -200 };
    const smooth = { x: -200, y: -200 };
    let rafId: number;
    let isHovering = false;

    const onMove = (e: MouseEvent) => {
      raw.x = e.clientX;
      raw.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${raw.x}px, ${raw.y}px)`;
        dotRef.current.style.opacity = "1";
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = isHovering ? "0.9" : "0.55";
      }

      // Check if hovering interactive element
      const target = e.target as HTMLElement | null;
      const interactive = !!target?.closest("a, button, input, textarea, select, summary, [role='button']");
      if (interactive !== isHovering) {
        isHovering = interactive;
        if (ringRef.current) {
          if (isHovering) {
            ringRef.current.style.width = "42px";
            ringRef.current.style.height = "42px";
            ringRef.current.style.marginLeft = "-21px";
            ringRef.current.style.marginTop = "-21px";
            ringRef.current.style.borderColor = "#a0522d";
            ringRef.current.style.backgroundColor = "rgba(139,69,19,0.06)";
          } else {
            ringRef.current.style.width = "30px";
            ringRef.current.style.height = "30px";
            ringRef.current.style.marginLeft = "-15px";
            ringRef.current.style.marginTop = "-15px";
            ringRef.current.style.borderColor = NEON;
            ringRef.current.style.backgroundColor = "transparent";
          }
        }
      }
    };

    const onDown = () => {
      if (dotRef.current) {
        dotRef.current.style.width = "12px";
        dotRef.current.style.height = "12px";
        dotRef.current.style.boxShadow = `0 0 0 2px ${NEON_DARK}, 0 0 12px ${NEON}`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${smooth.x}px, ${smooth.y}px) scale(0.85)`;
      }
    };

    const onUp = () => {
      if (dotRef.current) {
        dotRef.current.style.width = "9px";
        dotRef.current.style.height = "9px";
        dotRef.current.style.boxShadow = `0 0 0 2px ${NEON_DARK}, 0 0 8px ${NEON}`;
      }
    };

    const onMouseLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const onMouseEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = "1";
      if (ringRef.current) ringRef.current.style.opacity = isHovering ? "0.9" : "0.55";
    };

    const tick = () => {
      smooth.x += (raw.x - smooth.x) * 0.18;
      smooth.y += (raw.y - smooth.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${smooth.x}px, ${smooth.y}px)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Primary dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full transition-opacity duration-150"
        style={{
          width: 9,
          height: 9,
          marginLeft: -4.5,
          marginTop: -4.5,
          backgroundColor: NEON,
          boxShadow: `0 0 0 2px ${NEON_DARK}, 0 0 8px ${NEON}`,
          willChange: "transform",
          opacity: 0,
        }}
      />

      {/* Trailing ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full transition-[width,height,margin,border-color,background-color] duration-150 ease-out"
        style={{
          width: 30,
          height: 30,
          marginLeft: -15,
          marginTop: -15,
          border: `1.5px solid ${NEON}`,
          boxShadow: `0 0 6px ${NEON}33`,
          opacity: 0,
          willChange: "transform",
        }}
      />
    </>
  );
}

export default memo(CustomCursor);
