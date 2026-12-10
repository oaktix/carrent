"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/**
 * React Bits — SpotlightCard
 * Dynamic cursor-tracking radial spotlight glow on hover.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(16, 52, 166, 0.13)",
}: {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-hairline bg-surface-pearl transition-colors duration-200",
        className
      )}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(380px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * React Bits — ShimmerBadge
 * Continuous metallic shimmer lightbeam across a status/feature pill.
 */
export function ShimmerBadge({
  text,
  className = "",
  dot = true,
}: {
  text: string;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "relative inline-flex items-center gap-2 overflow-hidden rounded-pill px-3.5 py-1.5 text-xs font-semibold tracking-tight bg-surface-tile-1 text-white border border-white/15",
        className
      )}
    >
      {dot && <span className="w-2 h-2 rounded-full bg-amber shrink-0" />}
      <span className="relative z-10">{text}</span>
      <span className="absolute inset-0 -translate-x-full animate-[shimmer_2.8s_infinite] bg-gradient-to-r from-transparent via-amber/30 to-transparent pointer-events-none" />
    </span>
  );
}

/**
 * GSAP — MagneticButton
 * Subtle elastic magnetic pull toward cursor on desktop hover.
 */
export function MagneticWrap({
  children,
  className = "",
  strength = 0.25,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!wrapRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { left, top, width, height } = wrapRef.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * strength;
    const y = (e.clientY - (top + height / 2)) * strength;
    gsap.to(wrapRef.current, { x, y, duration: 0.28, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    if (!wrapRef.current) return;
    gsap.to(wrapRef.current, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.45)" });
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("inline-block", className)}
    >
      {children}
    </div>
  );
}

/**
 * React Bits + GSAP — RollingCounter
 * Smooth numeric count-up triggered on mount / ScrollTrigger enter.
 */
export function RollingCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const format = (n: number) =>
      `${prefix}${n.toLocaleString("en-GB", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}${suffix}`;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = format(value);
      return;
    }

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: value,
        duration: 1.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true,
        },
        onUpdate: () => {
          if (spanRef.current) {
            spanRef.current.textContent = format(obj.val);
          }
        },
      });
    }, spanRef);

    return () => ctx.revert();
  }, [value, prefix, suffix, decimals]);

  return (
    <span ref={spanRef} className={cn("tabular-nums", className)}>
      {prefix}
      {value.toLocaleString("en-GB", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}

/**
 * Lenis + GSAP — ScrollProgressBar
 * Thin top scroll progress indicator synced to page scroll.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.to(el, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.2,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] pointer-events-none bg-transparent">
      <div
        ref={barRef}
        className="h-full w-full bg-amber origin-left"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
