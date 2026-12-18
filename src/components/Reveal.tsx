"use client";

import { useEffect, useRef, useState } from "react";

export function Reveal({ children, className = "", as = "div", forceVisible = false }: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "blockquote";
  forceVisible?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(forceVisible);

  useEffect(() => {
    if (forceVisible) {
      setVisible(true);
      return;
    }
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [forceVisible]);

  const classes = `ib-reveal${visible ? " is-visible" : ""}${className ? ` ${className}` : ""}`;
  if (as === "article") return <article ref={ref as React.RefObject<HTMLElement>} className={classes}>{children}</article>;
  if (as === "blockquote") return <blockquote ref={ref as React.RefObject<HTMLQuoteElement>} className={classes}>{children}</blockquote>;
  return <div ref={ref as React.RefObject<HTMLDivElement>} className={classes}>{children}</div>;
}
