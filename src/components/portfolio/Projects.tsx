import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Reveal, SectionHeader } from "./SectionHeader";

type Project = {
  id: string;
  index: string;
  title: string;
  category: "Platform" | "AI" | "Infrastructure" | "3D";
  year: string;
  summary: string;
  tags: string[];
  metric: string;
};

const PROJECTS: Project[] = [
  {
    id: "hub",
    index: "001",
    title: "HyperVoid Hub",
    category: "Platform",
    year: "2026",
    summary:
      "The current portfolio and infrastructure showcase — a single surface unifying engineering, networks, and security work into one cohesive narrative.",
    tags: ["TanStack", "React", "Three.js", "Edge"],
    metric: "Lighthouse 98",
  },
  {
    id: "ai",
    index: "002",
    title: "HyperVoid AI",
    category: "AI",
    year: "2026",
    summary:
      "A modern AI platform with a clean white design, fluid animations, and a streaming-first interface built on top of a typed model gateway.",
    tags: ["LLM", "Streaming", "RAG", "TypeScript"],
    metric: "TTFB < 250ms",
  },
  {
    id: "admin",
    index: "003",
    title: "HyperVoid Admin",
    category: "Infrastructure",
    year: "2025",
    summary:
      "An advanced network and infrastructure management dashboard — topology, telemetry, alerts, and policy controls fused into a single operator console.",
    tags: ["SNMP", "gRPC", "WireGuard", "Postgres"],
    metric: "99.99% uptime",
  },
  {
    id: "lab",
    index: "004",
    title: "HyperVoid 3D Lab",
    category: "3D",
    year: "2025",
    summary:
      "An experimental playground for immersive 3D web experiences — shaders, generative geometry, and real-time interaction at the edge of the browser.",
    tags: ["Three.js", "GLSL", "WebGPU", "R3F"],
    metric: "60 FPS target",
  },
];

const FILTERS = ["All", "Platform", "AI", "Infrastructure", "3D"] as const;


function ProjectCard({ p }: { p: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -8;
    setTilt({ x, y });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ transform: `perspective(1000px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}
      className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 transition-colors duration-500 hover:border-white/30"
      data-cursor="hover"
    >
      <div className="grid-bg absolute inset-0 opacity-30" />
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl transition-opacity duration-700 group-hover:opacity-60" />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">{p.index}</div>
          <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">{p.year}</div>
        </div>

        <div className="my-12">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">{p.category}</div>
          <h3 className="font-display text-3xl font-light leading-tight text-white sm:text-4xl">{p.title}</h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55">{p.summary}</p>
        </div>

        <div>
          <div className="mb-5 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/70"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-5">
            <div className="font-mono text-[11px] text-white/60">
              <span className="text-white/40">metric · </span>
              <span className="text-white">{p.metric}</span>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white">
              <svg width="14" height="14" viewBox="0 0 24 24" className="text-white group-hover:text-black">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.6" fill="none" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const list = PROJECTS.filter((p) => filter === "All" || p.category === filter);

  return (
    <section
      ref={ref}
      id="projects"
      className="relative overflow-hidden border-t border-white/[0.06] px-6 py-32 lg:px-12 lg:py-40"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 opacity-30" />
      </motion.div>

      <div className="mx-auto max-w-[1800px]">
        <SectionHeader
          index="03"
          label="Selected Work"
          title={
            <>
              Case studies in<br />systems, scaled.
            </>
          }
          description="A curated set of projects across engineering, infrastructure, and security."
        />

        <Reveal>
          <div className="mb-10 flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                data-cursor="hover"
                className={`relative rounded-full border px-5 py-2 font-mono text-[11px] uppercase tracking-[0.25em] transition-all ${
                  filter === f
                    ? "border-white bg-white text-black"
                    : "border-white/15 text-white/60 hover:border-white/40 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid auto-rows-fr gap-6 md:grid-cols-2">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
