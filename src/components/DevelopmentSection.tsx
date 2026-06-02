"use client";

import { useEffect, useRef } from "react";
import { developmentItems, skills } from "@/data/reviewData";
import SectionHeader from "./SectionHeader";
import { useScrollAnimation } from "./useScrollAnimation";

const categoryConfig = {
  leadership: { label: "Leadership", color: "text-accent", dot: "bg-accent" },
  technical: { label: "Technical", color: "text-accent-blue", dot: "bg-accent-blue" },
  culture: { label: "Culture", color: "text-accent-warm", dot: "bg-accent-warm" },
};

function SkillBar({ name, level, note }: { name: string; level: number; note: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          bar.style.width = `${level}%`;
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(bar);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-text font-medium">{name}</span>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted font-mono">{note}</span>
          <span className="text-xs font-mono font-bold text-accent">{level}%</span>
        </div>
      </div>
      <div className="h-1.5 bg-border rounded-full overflow-hidden">
        <div
          ref={barRef}
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: "0%",
            background: "linear-gradient(90deg, #6ee7b7, #60a5fa)",
          }}
        />
      </div>
    </div>
  );
}

export default function DevelopmentSection() {
  const ref = useScrollAnimation();

  return (
    <section id="development" className="py-24 md:py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="section-animate">
          <SectionHeader
            index="03"
            title="Development"
            subtitle="Skills grown, capabilities deepened, and culture shaped throughout the year."
            accent="amber"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Skills radar / bars */}
          <div className="section-animate rounded-2xl border border-border bg-surface p-8">
            <h3 className="font-display text-lg font-bold text-text mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
              Skill Profile
            </h3>
            {skills.map((skill) => (
              <SkillBar key={skill.name} {...skill} />
            ))}
          </div>

          {/* Development items */}
          <div className="space-y-4">
            {developmentItems.map((item, i) => {
              const cat = categoryConfig[item.category];
              return (
                <div
                  key={i}
                  className="section-animate card-glow rounded-2xl border border-border bg-surface p-6"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`w-2 h-2 rounded-full ${cat.dot}`} />
                    <span className={`text-xs font-mono tracking-widest uppercase ${cat.color}`}>
                      {cat.label}
                    </span>
                  </div>
                  <h4 className="font-bold text-text mb-2" style={{ fontFamily: "Syne, sans-serif" }}>
                    {item.title}
                  </h4>
                  <p className="text-text-dim text-sm leading-relaxed mb-3">{item.description}</p>
                  {item.highlight && (
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-accent bg-accent/5 border border-accent/20 px-3 py-1.5 rounded-full">
                      <span>★</span>
                      {item.highlight}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
