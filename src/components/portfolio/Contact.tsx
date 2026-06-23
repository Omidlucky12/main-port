import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal, SectionHeader } from "./SectionHeader";

function MagneticButton({ children, href }: { children: React.ReactNode; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [t, setT] = useState({ x: 0, y: 0 });
  return (
    <a
      ref={ref}
      href={href}
      data-cursor="hover"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setT({ x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.3 });
      }}
      onMouseLeave={() => setT({ x: 0, y: 0 })}
      style={{ transform: `translate(${t.x}px, ${t.y}px)` }}
      className="magnetic group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-10 py-5 font-mono text-xs uppercase tracking-[0.3em] text-black"
    >
      <span>{children}</span>
      <span>→</span>
      <span className="absolute inset-0 -z-0 translate-y-full bg-black transition-transform duration-500 group-hover:translate-y-0" />
      <span className="absolute inset-0 z-10 flex items-center justify-center gap-3 text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        {children} →
      </span>
    </a>
  );
}

export function Contact() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () => {
      const d = new Date();
      setTime(d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }));
    };
    fmt();
    const i = setInterval(fmt, 1000);
    return () => clearInterval(i);
  }, []);

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/[0.06] px-6 py-40 lg:px-12 lg:py-52">
      <div className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 opacity-40" />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl"
        />
      </div>

      <div className="mx-auto max-w-[1800px]">
        <SectionHeader
          index="10"
          label="Contact"
          title={
            <>
              Let's build<br />
              <span className="text-stroke">something exceptional.</span>
            </>
          }
        />

        <Reveal>
          <div className="mt-12 flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-6">
              <a
                href="mailto:hello@omid.dev"
                data-cursor="hover"
                className="block font-display text-4xl font-light text-white transition-colors hover:text-white/60 sm:text-6xl lg:text-7xl"
              >
                hello@omid.dev
              </a>
              <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">
                <a href="#" data-cursor="hover" className="transition hover:text-white">GitHub ↗</a>
                <a href="#" data-cursor="hover" className="transition hover:text-white">LinkedIn ↗</a>
                <a href="#" data-cursor="hover" className="transition hover:text-white">X / Twitter ↗</a>
                <a href="#" data-cursor="hover" className="transition hover:text-white">Read.cv ↗</a>
              </div>
            </div>
            <MagneticButton href="mailto:hello@omid.dev">Start a Project</MagneticButton>
          </div>
        </Reveal>
      </div>

      <footer className="mx-auto mt-32 max-w-[1800px] border-t border-white/10 pt-10">
        <div className="flex flex-col gap-6 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <div>© 2026 Omid Matloobian · All systems nominal</div>
          <div className="tabular-nums text-white/60">{time} · TEHRAN</div>
          <div>Designed & engineered in-house</div>
        </div>
      </footer>
    </section>
  );
}
