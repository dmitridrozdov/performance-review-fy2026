"use client";

interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
  accent?: "green" | "blue" | "amber";
}

const accentColors = {
  green: "text-accent",
  blue: "text-accent-blue",
  amber: "text-accent-warm",
};

const accentBorders = {
  green: "border-accent/30 bg-accent/5",
  blue: "border-accent-blue/30 bg-accent-blue/5",
  amber: "border-accent-warm/30 bg-accent-warm/5",
};

export default function SectionHeader({
  index,
  title,
  subtitle,
  accent = "green",
}: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-16">
      <div className={`inline-flex items-center gap-3 px-4 py-1.5 rounded-full border text-xs font-mono tracking-widest uppercase mb-6 ${accentBorders[accent]}`}>
        <span className={accentColors[accent]}>{index}</span>
        <span className="text-text-dim">/</span>
        <span className="text-text-dim">{title}</span>
      </div>
      <h2
        className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text leading-tight"
        style={{ fontFamily: "Syne, sans-serif" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-text-dim text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
