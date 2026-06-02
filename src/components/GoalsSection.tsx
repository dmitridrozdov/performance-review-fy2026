"use client";

import { goals } from "@/data/reviewData";
import SectionHeader from "./SectionHeader";
import { useScrollAnimation } from "./useScrollAnimation";

const pillarConfig = {
  people: { label: "People", icon: "◎", color: "text-accent", bg: "bg-accent/10 border-accent/20" },
  product: { label: "Product", icon: "◈", color: "text-accent-blue", bg: "bg-accent-blue/10 border-accent-blue/20" },
  process: { label: "Process", icon: "◇", color: "text-accent-warm", bg: "bg-accent-warm/10 border-accent-warm/20" },
  growth: { label: "Growth", icon: "◉", color: "text-purple-400", bg: "bg-purple-400/10 border-purple-400/20" },
};

const priorityConfig = {
  high: { label: "High Priority", color: "text-accent", bar: "bg-accent" },
  medium: { label: "Medium Priority", color: "text-text-dim", bar: "bg-text-dim" },
};

export default function GoalsSection() {
  const ref = useScrollAnimation();

  return (
    <section id="goals" className="py-24 md:py-32 px-6 bg-surface/40" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="section-animate">
          <SectionHeader
            index="04"
            title="Goals for FY2027"
            subtitle="Where I'm headed — commitments to people, product, process, and personal growth."
            accent="green"
          />
        </div>

        {/* Pillar summary */}
        <div className="section-animate grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {Object.entries(pillarConfig).map(([key, cfg]) => {
            const count = goals.filter((g) => g.pillar === key).length;
            return (
              <div key={key} className={`rounded-xl border p-4 text-center ${cfg.bg}`}>
                <div className={`text-2xl mb-1 ${cfg.color}`}>{cfg.icon}</div>
                <div className={`text-xs font-mono tracking-wider uppercase ${cfg.color}`}>{cfg.label}</div>
                <div className="text-2xl font-bold text-text mt-1" style={{ fontFamily: "Syne, sans-serif" }}>
                  {count}
                </div>
              </div>
            );
          })}
        </div>

        {/* Goals list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {goals.map((goal, i) => {
            const pillar = pillarConfig[goal.pillar];
            const priority = priorityConfig[goal.priority];
            return (
              <div
                key={i}
                className="section-animate card-glow rounded-2xl border border-border bg-bg p-7 flex flex-col gap-4"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className={`text-xl ${pillar.color}`}>{pillar.icon}</span>
                    <span className={`text-xs font-mono tracking-widest uppercase ${pillar.color}`}>
                      {pillar.label}
                    </span>
                  </div>
                  <span className={`text-xs font-mono ${priority.color}`}>{priority.label}</span>
                </div>

                {/* Title */}
                <h3
                  className="text-lg font-bold text-text leading-snug"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {goal.title}
                </h3>

                {/* Description */}
                <p className="text-text-dim text-sm leading-relaxed flex-1">{goal.description}</p>

                {/* KPI */}
                {goal.kpi && (
                  <div className="flex items-center gap-2 pt-2 border-t border-border">
                    <svg className="w-3.5 h-3.5 text-accent shrink-0" viewBox="0 0 14 14" fill="none">
                      <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    <span className="text-xs font-mono text-accent">{goal.kpi}</span>
                  </div>
                )}

                {/* Priority bar */}
                <div className="h-0.5 rounded-full bg-border overflow-hidden">
                  <div
                    className={`h-full ${priority.bar} opacity-60`}
                    style={{ width: goal.priority === "high" ? "80%" : "45%" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
