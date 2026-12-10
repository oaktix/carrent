"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SpotlightCard, RollingCounter } from "@/components/react-bits";
import { cn } from "@/lib/utils";

/**
 * Modern Bento KPI Card with cursor spotlight and rolling counter.
 */
export function BentoKpiCard({
  label,
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  sub,
  badge,
  badgeTone = "neutral",
  icon,
}: {
  label: string;
  value: number | string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  sub?: string;
  badge?: string;
  badgeTone?: "amber" | "green" | "crimson" | "neutral";
  icon?: React.ReactNode;
}) {
  const toneStyles = {
    amber: "bg-amber/20 text-ink",
    green: "bg-emerald-500/15 text-emerald-800",
    crimson: "bg-crimson/15 text-crimson",
    neutral: "bg-canvas-parchment text-body-muted",
  };

  return (
    <SpotlightCard className="p-5 flex flex-col justify-between">
      <div className="flex items-start justify-between gap-2 mb-3">
        <span className="text-xs font-semibold text-body-muted uppercase tracking-wider">{label}</span>
        {icon && (
          <div className="w-8 h-8 rounded-lg bg-bone border border-hairline flex items-center justify-center text-ink shrink-0">
            {icon}
          </div>
        )}
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <div className="text-display-md font-bold text-ink">
          {typeof value === "number" ? (
            <RollingCounter value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
          ) : (
            value
          )}
        </div>
        {badge && (
          <span className={cn("px-2 py-0.5 rounded-pill text-[11px] font-semibold shrink-0", toneStyles[badgeTone])}>
            {badge}
          </span>
        )}
      </div>
      {sub && <p className="text-caption text-body-muted mt-1.5">{sub}</p>}
    </SpotlightCard>
  );
}

/**
 * Interactive GSAP-animated bar chart with hover tooltips.
 */
export function InteractiveBarChart({
  data,
  unitPrefix = "£",
}: {
  data: { label: string; value: number }[];
  unitPrefix?: string;
}) {
  const chartRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".chart-bar",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.75,
          stagger: 0.06,
          ease: "power3.out",
          transformOrigin: "bottom",
        }
      );
    }, el);
    return () => ctx.revert();
  }, [data]);

  return (
    <div ref={chartRef} className="w-full">
      <div className="h-44 flex items-end gap-2.5 sm:gap-4 pt-6 pb-2">
        {data.map((item, idx) => {
          const pct = Math.max(8, Math.round((item.value / maxVal) * 100));
          const isHovered = hoveredIdx === idx;
          return (
            <div
              key={item.label}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer relative"
            >
              {isHovered && (
                <div className="absolute -top-2 px-2 py-0.5 rounded-md bg-ink text-bone text-[11px] font-semibold whitespace-nowrap z-10 shadow-xs">
                  {unitPrefix}
                  {item.value.toLocaleString("en-GB")}
                </div>
              )}
              <div className="w-full flex-1 flex items-end">
                <div
                  className={cn(
                    "chart-bar w-full rounded-t-lg transition-colors duration-150",
                    isHovered ? "bg-amber" : "bg-ink/80 group-hover:bg-amber"
                  )}
                  style={{ height: `${pct}%` }}
                />
              </div>
              <span className="text-[11px] font-medium text-body-muted mt-2">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Animated circular progress ring for readiness / utilisation.
 */
export function ProgressRing({
  percent,
  label,
  sublabel,
}: {
  percent: number;
  label: string;
  sublabel?: string;
}) {
  const circleRef = useRef<SVGCircleElement>(null);
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (percent / 100) * circumference;

  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.strokeDashoffset = String(targetOffset);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { strokeDashoffset: circumference },
        { strokeDashoffset: targetOffset, duration: 1, ease: "power2.out" }
      );
    });
    return () => ctx.revert();
  }, [circumference, targetOffset]);

  return (
    <div className="flex items-center gap-4">
      <div className="relative w-20 h-20 shrink-0">
        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 88 88">
          <circle
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke="var(--color-canvas-parchment)"
            strokeWidth="8"
          />
          <circle
            ref={circleRef}
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke="var(--color-amber)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={targetOffset}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-caption font-bold text-ink">
          {percent}%
        </span>
      </div>
      <div>
        <div className="text-body font-semibold text-ink">{label}</div>
        {sublabel && <p className="text-caption text-body-muted">{sublabel}</p>}
      </div>
    </div>
  );
}
