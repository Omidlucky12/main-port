import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SectionHeader } from "./SectionHeader";

const GROUPS = [
  {
    label: "Programming",
    items: [
      { name: "Python", level: 95 },
      { name: "TypeScript", level: 92 },
      { name: "JavaScript", level: 95 },
      { name: "React", level: 93 },
      { name: "Next.js", level: 88 },
      { name: "Node.js", level: 90 },
    ],
  },
  {
    label: "Networking",
    items: [
      { name: "Cisco", level: 90 },
      { name: "MikroTik", level: 88 },
      { name: "Linux", level: 94 },
      { name: "Virtualization", level: 86 },
      { name: "Security", level: 91 },
    ],
  },
  {
    label: "DevOps & Cloud",
    items: [
      { name: "Docker / K8s", level: 88 },
      { name: "CI / CD", level: 90 },
      { name: "Terraform", level: 80 },
      { name: "Observability", level: 85 },
      { name: "AWS / GCP", level: 82 },
    ],
  },
];

function Bar({ name, level, i }: { name: string; level: number; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <div ref={ref} className="group relative">
      <div className="mb-2 flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
        <span className="text-white">{name}</span>
        <span className="text-white/40 tabular-nums">{String(level).padStart(3, "0")}</span>
      </div>
      <div className="relative h-px w-full overflow-hidden bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 left-0 bg-white"
        />
        <motion.div
          initial={{ x: "-100%" }}
          animate={inView ? { x: "100%" } : {}}
          transition={{ duration: 1.4, delay: i * 0.07 + 0.4 }}
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-white/[0.06] bg-black px-6 py-32 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1800px]">
        <SectionHeader
          index="02"
          label="Capabilities"
          title={
            <>
              A toolkit refined<br />through <span className="text-stroke">shipping</span>.
            </>
          }
          description="Calibrated proficiency across the full surface area of modern systems — from packets on the wire to pixels in the browser."
        />

        <div className="grid gap-12 lg:grid-cols-3">
          {GROUPS.map((g, gi) => (
            <div key={g.label} className="space-y-8">
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
                <span className="text-white/70">0{gi + 1}</span>
                <span className="h-px flex-1 bg-white/10" />
                {g.label}
              </div>
              <div className="space-y-7">
                {g.items.map((it, i) => (
                  <Bar key={it.name} {...it} i={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
