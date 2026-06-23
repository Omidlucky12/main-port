import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal, SectionHeader } from "./SectionHeader";

const TOPOLOGY = [
  { id: "core1", label: "CORE-01", x: 50, y: 30, type: "core" },
  { id: "core2", label: "CORE-02", x: 50, y: 70, type: "core" },
  { id: "edge1", label: "EDGE-NA", x: 15, y: 20, type: "edge" },
  { id: "edge2", label: "EDGE-EU", x: 15, y: 80, type: "edge" },
  { id: "edge3", label: "EDGE-ME", x: 85, y: 50, type: "edge" },
  { id: "fw", label: "FW-CLUSTER", x: 50, y: 50, type: "fw" },
];

const LINKS: Array<[string, string]> = [
  ["core1", "core2"],
  ["core1", "edge1"],
  ["core1", "edge3"],
  ["core2", "edge2"],
  ["core2", "edge3"],
  ["core1", "fw"],
  ["core2", "fw"],
];

const LOG_LINES = [
  "[OK] BGP session 192.0.2.1 ESTABLISHED · AS65010",
  "[OK] WireGuard tunnel eu-me · handshake 12ms",
  "[OK] OSPF area 0.0.0.0 · 24 neighbors full",
  "[INFO] Suricata · 0 alerts last 60s",
  "[OK] Edge-NA · p99 14ms · loss 0.000%",
  "[INFO] Backbone utilization · 38%",
  "[OK] Wazuh agents · 412/412 active",
  "[INFO] Auto-failover ready · RTO 800ms",
];

function Node({ n, active }: { n: (typeof TOPOLOGY)[number]; active: boolean }) {
  return (
    <g transform={`translate(${n.x}, ${n.y})`}>
      <circle r="3.5" fill="black" stroke="white" strokeWidth="0.4" />
      <circle r="1.4" fill="white" className={active ? "animate-pulse" : ""} />
      {n.type === "core" && <circle r="6" fill="none" stroke="white" strokeWidth="0.2" opacity="0.5" />}
      <text x="5" y="1" fontSize="2.2" fill="rgba(255,255,255,0.7)" fontFamily="JetBrains Mono">
        {n.label}
      </text>
    </g>
  );
}

export function Networking() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [logs, setLogs] = useState<string[]>([]);
  const [t, setT] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const it = setInterval(() => {
      setLogs((prev) => [LOG_LINES[i % LOG_LINES.length], ...prev].slice(0, 8));
      i++;
    }, 1200);
    const it2 = setInterval(() => setT((v) => v + 1), 80);
    return () => {
      clearInterval(it);
      clearInterval(it2);
    };
  }, [inView]);

  const nodeMap = Object.fromEntries(TOPOLOGY.map((n) => [n.id, n]));

  return (
    <section ref={ref} id="networking" className="relative border-t border-white/[0.06] px-6 py-32 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1800px]">
        <SectionHeader
          index="07"
          label="Network Engineering"
          title={
            <>
              Backbones that<br />don't blink.
            </>
          }
          description="A live diagram of a representative resilient backbone — multi-region, identity-aware, observable end-to-end."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent p-2">
              <div className="grid-bg absolute inset-0 opacity-30" />
              <svg viewBox="0 0 100 100" className="relative h-[480px] w-full">
                {LINKS.map(([a, b], i) => {
                  const A = nodeMap[a];
                  const B = nodeMap[b];
                  const dash = 4;
                  const offset = -((t + i * 8) % 40);
                  return (
                    <g key={`${a}-${b}`}>
                      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="white" strokeWidth="0.15" opacity="0.3" />
                      <line
                        x1={A.x}
                        y1={A.y}
                        x2={B.x}
                        y2={B.y}
                        stroke="white"
                        strokeWidth="0.35"
                        strokeDasharray={`${dash} ${dash * 3}`}
                        strokeDashoffset={offset}
                        opacity="0.9"
                      />
                    </g>
                  );
                })}
                {TOPOLOGY.map((n) => (
                  <Node key={n.id} n={n} active />
                ))}
              </svg>
              <div className="absolute bottom-4 left-6 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                topology · live
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-4" delay={0.15}>
            <div className="flex h-full flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { k: "Uptime", v: "99.997%" },
                  { k: "p99 RTT", v: "14ms" },
                  { k: "AS Numbers", v: "12" },
                  { k: "Throughput", v: "120G" },
                ].map((s) => (
                  <div key={s.k} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">{s.k}</div>
                    <div className="mt-1 font-display text-2xl font-light text-white">{s.v}</div>
                  </div>
                ))}
              </div>

              <div className="relative flex-1 overflow-hidden rounded-xl border border-white/10 bg-black p-4 font-mono text-[11px] leading-relaxed">
                <div className="mb-2 flex items-center justify-between text-white/40">
                  <span>noc.tail</span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                    live
                  </span>
                </div>
                <div className="space-y-1">
                  {logs.map((l, i) => (
                    <motion.div
                      key={`${l}-${i}`}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1 - i * 0.1, x: 0 }}
                      className="text-white/80"
                    >
                      <span className="text-white/30">{String(Date.now() - i * 1200).slice(-4)}</span>{" "}
                      {l}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
