"use client";

import { feedbacks } from "@/data/reviewData";
import SectionHeader from "./SectionHeader";
import { useScrollAnimation } from "./useScrollAnimation";

export default function FeedbacksSection() {
  const ref = useScrollAnimation();

  return (
    <section id="feedbacks" className="py-24 md:py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="section-animate">
          <SectionHeader
            index="01"
            title="Feedbacks"
            subtitle="What colleagues, peers, and partners say about working with Dmytro this year."
            accent="green"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {feedbacks.map((item, i) => (
            <div
              key={i}
              className={`section-animate card-glow rounded-2xl border border-border bg-surface p-6 flex flex-col gap-4 ${
                i === 0 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Sentiment indicator */}
              <div className="flex items-center justify-between">
                <div className="flex gap-2 flex-wrap">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2 py-0.5 rounded-full bg-accent/5 border border-accent/15 text-accent/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div
                  className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    item.sentiment === "positive"
                      ? "bg-accent shadow-[0_0_8px_#6ee7b7]"
                      : "bg-accent-warm shadow-[0_0_8px_#fbbf24]"
                  }`}
                />
              </div>

              {/* Quote */}
              <blockquote className="text-text-dim text-sm leading-relaxed flex-1">
                <span className="text-accent text-2xl leading-none font-display" style={{ fontFamily: "Syne, sans-serif" }}>"</span>
                {item.quote}
              </blockquote>

              {/* Author */}
              <div className="border-t border-border pt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent/30 to-accent-blue/20 border border-border flex items-center justify-center text-xs font-bold text-accent">
                  {item.author.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-medium text-text">{item.author}</div>
                  <div className="text-xs text-muted font-mono">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary stat */}
        <div className="section-animate mt-10 p-6 rounded-2xl border border-accent/20 bg-accent/5 flex items-center justify-between">
          <div className="text-sm text-text-dim">
            <span className="text-accent font-semibold">{feedbacks.filter((f) => f.sentiment === "positive").length}</span> of{" "}
            {feedbacks.length} reviewers gave explicitly positive feedback
          </div>
          <div className="font-mono text-xs text-muted">360° Review · FY2026</div>
        </div>
      </div>
    </section>
  );
}
