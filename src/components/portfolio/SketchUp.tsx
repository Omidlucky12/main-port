import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Reveal, SectionHeader } from "./SectionHeader";

const SCENES = [
  { name: "Skyhaven Residence", type: "Residential · Concept", year: "2025" },
  { name: "Meridian Atrium", type: "Commercial · Lobby", year: "2024" },
  { name: "Equinox Pavilion", type: "Cultural · Exhibition", year: "2024" },
  { name: "Helix Workspace", type: "Interior · Office", year: "2023" },
];

function BeforeAfter() {
  const [pct, setPct] = useState(50);
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 select-none"
      data-cursor="hover"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPct(((e.clientX - r.left) / r.width) * 100);
      }}
    >
      {/* "After" — clean render */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, #f4f4f4 0%, #999 35%, #1c1c1c 70%, #000 100%)",
        }}
      >
        <svg viewBox="0 0 160 100" className="absolute inset-0 h-full w-full opacity-90">
          <path d="M0 80 L40 30 L80 60 L120 20 L160 75 L160 100 L0 100 Z" fill="#0a0a0a" />
          <path d="M0 80 L40 30 L80 60 L120 20 L160 75" stroke="#fff" strokeWidth="0.3" fill="none" opacity="0.6" />
          <rect x="40" y="40" width="14" height="20" fill="#fff" opacity="0.05" stroke="#fff" strokeWidth="0.15" />
          <rect x="64" y="50" width="14" height="20" fill="#fff" opacity="0.05" stroke="#fff" strokeWidth="0.15" />
          <rect x="100" y="35" width="14" height="25" fill="#fff" opacity="0.05" stroke="#fff" strokeWidth="0.15" />
        </svg>
      </div>

      {/* "Before" — wireframe */}
      <div
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${pct}%` }}
      >
        <div className="grid-bg absolute inset-0 bg-black opacity-100" />
        <svg viewBox="0 0 160 100" className="absolute inset-0 h-full w-full">
          <path d="M0 80 L40 30 L80 60 L120 20 L160 75" stroke="#fff" strokeWidth="0.3" fill="none" />
          <rect x="40" y="40" width="14" height="20" fill="none" stroke="#fff" strokeWidth="0.2" />
          <rect x="64" y="50" width="14" height="20" fill="none" stroke="#fff" strokeWidth="0.2" />
          <rect x="100" y="35" width="14" height="25" fill="none" stroke="#fff" strokeWidth="0.2" />
          <line x1="0" y1="80" x2="160" y2="80" stroke="#fff" strokeWidth="0.15" />
          <text x="4" y="96" fontSize="3" fill="white" fontFamily="JetBrains Mono">wireframe</text>
        </svg>
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white"
        style={{ left: `${pct}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-black/70 backdrop-blur">
          <svg width="14" height="14" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8" fill="none">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </div>
      </div>

      <div className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">
        Concept
      </div>
      <div className="absolute right-4 top-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">
        Render
      </div>
    </div>
  );
}

export function SketchUp() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} id="sketchup" className="relative overflow-hidden border-t border-white/[0.06] bg-black px-6 py-32 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1800px]">
        <SectionHeader
          index="08"
          label="SketchUp Portfolio"
          title={
            <>
              Architecture,<br />drawn in volumes.
            </>
          }
          description="Selected architectural studies. Concept to cinematic render."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <BeforeAfter />
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
              Drag horizontally to reveal — concept ⇄ render
            </p>
          </Reveal>

          <motion.div style={{ y }} className="space-y-3 lg:col-span-4">
            {SCENES.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.08}>
                <div
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-all hover:border-white/30 hover:bg-white/[0.05]"
                  data-cursor="hover"
                >
                  <div>
                    <div className="font-display text-xl text-white">{s.name}</div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                      {s.type}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[11px] text-white/50">
                    {s.year}
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
