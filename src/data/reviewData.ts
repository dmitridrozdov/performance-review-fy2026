export type FeedbackItem = {
  author: string;
  role: string;
  quote: string;
  sentiment: "positive" | "constructive";
  tags: string[];
};

export type Deliverable = {
  title: string;
  description: string;
  impact: string;
  status: "completed" | "in-progress" | "shipped";
  metrics?: string;
  tags: string[];
  quarter: "Q1" | "Q2" | "Q3" | "Q4";
};

export type SkillArea = {
  name: string;
  level: number; // 0–100
  note: string;
};

export type DevelopmentItem = {
  category: "technical" | "leadership" | "culture";
  title: string;
  description: string;
  highlight?: string;
};

export type Goal = {
  title: string;
  description: string;
  priority: "high" | "medium";
  pillar: "people" | "product" | "process" | "growth";
  kpi?: string;
};

// ─── DATA ────────────────────────────────────────────────────────────────────

export const feedbacks: FeedbackItem[] = [
  {
    author: "Sarah Mitchell",
    role: "Engineering Manager",
    quote:
      "Dmytro has been a pillar of the team. His ability to unblock engineers and raise the technical bar simultaneously is rare. The chapter is noticeably stronger because of his leadership.",
    sentiment: "positive",
    tags: ["Leadership", "Technical Excellence"],
  },
  {
    author: "Lucas Ferreira",
    role: "Senior Software Engineer",
    quote:
      "Working with Dmytro changed how I approach architecture decisions. He asks the right questions and creates space for the team to find the answers themselves rather than just handing them down.",
    sentiment: "positive",
    tags: ["Mentorship", "Architecture"],
  },
  {
    author: "Priya Nair",
    role: "Product Manager",
    quote:
      "Dmytro bridges the gap between product vision and technical feasibility better than anyone I've worked with. Delivery timelines became more predictable once he introduced structured estimation practices.",
    sentiment: "positive",
    tags: ["Delivery", "Collaboration"],
  },
  {
    author: "Tom Kowalski",
    role: "Staff Engineer",
    quote:
      "Dmytro is a strong advocate for code quality. One area to grow is delegating more ownership to mid-level engineers — giving them more autonomy earlier could accelerate their growth.",
    sentiment: "constructive",
    tags: ["Delegation", "Growth"],
  },
  {
    author: "Aisha Okonkwo",
    role: "Engineering Manager (Adjacent Team)",
    quote:
      "His cross-team collaboration on the platform migration was outstanding. He brought a calm, structured approach that kept everyone aligned even when scope was ambiguous.",
    sentiment: "positive",
    tags: ["Collaboration", "Platform"],
  },
];

export const deliverables: Deliverable[] = [
  {
    title: "Platform Migration to Microservices",
    description:
      "Led the end-to-end architecture redesign and incremental migration of the monolithic core service to a microservices-based architecture.",
    impact: "Reduced deployment lead time by 60% and enabled independent team scaling.",
    status: "shipped",
    metrics: "12 engineers, 8 months, zero downtime cutover",
    tags: ["Architecture", "Platform", "Backend"],
    quarter: "Q1",
  },
  {
    title: "Chapter Engineering Standards v2",
    description:
      "Authored and drove adoption of updated coding standards, PR review norms, and testing guidelines across the 14-person chapter.",
    impact: "PR cycle time dropped from 3.2 days to 1.4 days. Defect rate reduced 35%.",
    status: "completed",
    metrics: "100% chapter adoption within 6 weeks",
    tags: ["Process", "Quality", "Documentation"],
    quarter: "Q2",
  },
  {
    title: "Developer Onboarding Overhaul",
    description:
      "Redesigned the onboarding program for new engineers, including runbooks, pairing schedules, and a structured 30-60-90 day ramp plan.",
    impact: "Time-to-first-PR reduced from 9 days to 4 days for new hires.",
    status: "completed",
    metrics: "5 engineers onboarded in Q3 using new process",
    tags: ["People", "Culture", "Process"],
    quarter: "Q3",
  },
  {
    title: "Real-Time Notification System",
    description:
      "Designed and delivered a WebSocket-based notification system handling multi-tenant event streams with sub-100ms P99 latency.",
    impact: "Enabled 3 new product features previously blocked on infrastructure.",
    status: "shipped",
    metrics: "250k+ daily active connections at peak",
    tags: ["Backend", "Infrastructure", "Real-time"],
    quarter: "Q2",
  },
  {
    title: "Chapter OKR Alignment Program",
    description:
      "Introduced a quarterly OKR alignment ritual for the chapter, mapping individual work to company-level objectives.",
    impact: "Improved team clarity score in engagement survey from 62% to 81%.",
    status: "in-progress",
    metrics: "Q4 retro pending",
    tags: ["Leadership", "Strategy"],
    quarter: "Q4",
  },
];

export const skills: SkillArea[] = [
  { name: "System Design & Architecture", level: 90, note: "Led 3 major system redesigns this year" },
  { name: "Engineering Leadership", level: 85, note: "Chapter of 14 engineers across 3 squads" },
  { name: "Mentorship & Coaching", level: 82, note: "2 engineers promoted under guidance" },
  { name: "Cross-functional Collaboration", level: 88, note: "Strong PM & Design partnerships" },
  { name: "Technical Delivery", level: 87, note: "Consistent on-time, high-quality output" },
  { name: "Strategic Thinking", level: 78, note: "Growing into org-level planning" },
];

export const developmentItems: DevelopmentItem[] = [
  {
    category: "leadership",
    title: "Chapter Lead Effectiveness",
    description:
      "Grew the chapter from 10 to 14 engineers while maintaining team health metrics. Introduced bi-weekly 1:1 coaching cadences and quarterly career conversations.",
    highlight: "2 direct promotions supported",
  },
  {
    category: "technical",
    title: "Distributed Systems Depth",
    description:
      "Completed the MIT 6.824 Distributed Systems course and applied learnings directly to the notification system design. Contributed internal tech talks on consistency models.",
    highlight: "3 internal tech talks delivered",
  },
  {
    category: "culture",
    title: "Psychological Safety Initiatives",
    description:
      "Ran a blameless post-mortem pilot after two production incidents. The format was adopted by two adjacent teams. Championed async-first communication norms.",
    highlight: "Adopted org-wide",
  },
  {
    category: "technical",
    title: "TypeScript & Modern Frontend",
    description:
      "Upskilled in modern TypeScript patterns and Next.js to better support full-stack engineers in the chapter and reduce the backend/frontend knowledge gap.",
    highlight: "Now reviewing TS PRs confidently",
  },
];

export const goals: Goal[] = [
  {
    title: "Grow Two Engineers to Senior IC",
    description:
      "Define clear promotion rubrics for Alex and Mia, assign them scope-expanding projects, and provide structured feedback loops every sprint.",
    priority: "high",
    pillar: "people",
    kpi: "2 promotions by Q3 FY2027",
  },
  {
    title: "Drive Platform Observability Initiative",
    description:
      "Own the chapter's contribution to the company-wide observability revamp — OpenTelemetry adoption, custom dashboards, and on-call runbook maturity.",
    priority: "high",
    pillar: "product",
    kpi: "MTTR reduced by 40%",
  },
  {
    title: "Establish Chapter Knowledge Base",
    description:
      "Build a living documentation hub for architecture decisions (ADRs), runbooks, and engineering principles. Target: every decision documented within 2 weeks of being made.",
    priority: "medium",
    pillar: "process",
    kpi: "80%+ ADR coverage by Q2",
  },
  {
    title: "Public Technical Presence",
    description:
      "Publish at least 4 engineering blog posts and present at one external conference or meetup to build Dmytro's personal brand and attract talent to the team.",
    priority: "medium",
    pillar: "growth",
    kpi: "4 posts + 1 talk by EOY",
  },
  {
    title: "Expand Chapter to 18 Engineers",
    description:
      "Partner with Talent and EM to hire 4 engineers (2 mid, 1 senior, 1 staff) while maintaining a high hiring bar and culture fit. Personally lead technical interviews.",
    priority: "high",
    pillar: "people",
    kpi: "4 hires, <90 day ramp each",
  },
];
