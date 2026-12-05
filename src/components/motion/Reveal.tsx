"use client";
import { useEffect, useRef, useState } from "react";

// Fades and lifts its children in when they scroll into view.
// Content is visible by default (server render, no JavaScript, failed
// hydration). Only after mount, and only for blocks that start below the fold,
// is the hidden state applied; a timer reveals everything regardless.
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const canObserve = typeof IntersectionObserver !== "undefined";
    const top = el.getBoundingClientRect().top;
    if (!canObserve || top < window.innerHeight) {
      return;
    }
    setArmed(true);
    const fallback = window.setTimeout(() => setShown(true), 2500);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    const onScroll = () => {
      // belt and braces: anything above the bottom edge is shown
      if (el.getBoundingClientRect().top < window.innerHeight) setShown(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`${armed ? "reveal" : ""} ${armed && shown ? "reveal-in" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
