"use client";

import { deliverables } from "@/data/reviewData";
import SectionHeader from "./SectionHeader";
import { useScrollAnimation } from "./useScrollAnimation";

const statusConfig = {
  shipped: { label: "Shipped", color: "text-accent", bg: "bg-accent/10 border-accent/20" },
  completed: { label: "Completed", color: "text-accent-blue", bg: "bg-accent-blue/10 border-accent-blue/20" },
  "in-progress": { label: "In Progress", color: "text-accent-warm", bg: "bg-accent-warm/10 border-accent-warm/20" },
};

const quarterColors: Record<string, string> = {
  Q1: "text-accent/60",
  Q2: "text-accent-blue/60",
  Q3: "text-accent-warm/60",
  Q4: "text-text-dim",
};

export default function DeliverablesSection() {
  const ref = useScrollAnimation();

  return (
    <section id="deliverables" className="py-24 md:py-32 px-6 bg-surface/40" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="section-animate">
          <SectionHeader
            index="02"
            title="Deliverables"
            subtitle="Key projects, initiatives, and outcomes shipped across FY2026."
            accent="blue"
          />
        </div>

        <div className="space-y-4">
          {deliverables.map((item, i) => {
            const status = statusConfig[item.status];
            return (
              <div
                key={i}
                className="section-animate card-glow rounded-2xl border border-border bg-bg p-6 md:p-8"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  {/* Quarter */}
                  <div className={`font-mono text-xs font-bold tracking-widest shrink-0 w-10 pt-1 ${quarterColors[item.quarter]}`}>
                    {item.quarter}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                      <h3
                        className="text-lg md:text-xl font-bold text-text"
                        style={{ fontFamily: "Syne, sans-serif" }}
                      >
                        {item.title}
                      </h3>
                      <span className={`text-xs font-mono px-3 py-1 rounded-full border ${status.bg} ${status.color} shrink-0`}>
                        {status.label}
                      </span>
                    </div>

                    <p className="text-text-dim text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Impact */}
                    <div className="flex items-start gap-2 mb-4">
                      <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" viewBox="0 0 16 16" fill="none">
                        <path d="M8 2l1.5 4.5H14l-3.75 2.75 1.5 4.5L8 11l-3.75 2.75 1.5-4.5L2 6.5h4.5L8 2z" fill="currentColor" />
                      </svg>
                      <p className="text-sm text-text">{item.impact}</p>
                    </div>

                    {/* Bottom row */}
                    <div className="flex flex-wrap items-center gap-3">
                      {item.metrics && (
                        <span className="font-mono text-xs text-muted bg-border/50 px-3 py-1 rounded-full">
                          {item.metrics}
                        </span>
                      )}
                      {item.tags.map((tag) => (
                        <span key={tag} className="text-xs text-text-dim border border-border/60 px-2 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
