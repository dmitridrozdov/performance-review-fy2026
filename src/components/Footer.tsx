"use client";

export default function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <p
            className="text-text font-bold text-lg"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Dmytro Drozdov
          </p>
          <p className="text-muted text-sm font-mono">Chapter Lead · Software Engineers</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-muted">
          <span className="dot-accent" />
          <span>Performance Review · FY2026</span>
        </div>
        <p className="text-xs text-muted font-mono">Prepared {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long" })}</p>
      </div>
    </footer>
  );
}
