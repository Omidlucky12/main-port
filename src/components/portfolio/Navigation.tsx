import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import portrait from "@/assets/omid-portrait.jpg.asset.json";

const NAV = [
  { label: "Index", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export function Navigation() {
  const { scrollY } = useScroll();
  const blur = useTransform(scrollY, [0, 200], [0, 16]);
  const [now, setNow] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fmt = () => {
      const d = new Date();
      setNow(
        d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false }) +
          " UTC" + (-d.getTimezoneOffset() / 60 >= 0 ? "+" : "") + -d.getTimezoneOffset() / 60,
      );
    };
    fmt();
    const i = setInterval(fmt, 30000);
    return () => clearInterval(i);
  }, []);

  return (
    <>
      <motion.header
        style={{ backdropFilter: blur.get() ? `blur(${blur.get()}px)` : undefined }}
        className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-black/30 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-16 max-w-[1800px] items-center justify-between px-6 lg:px-12">
          <a href="#hero" className="group flex items-center gap-3" data-cursor="hover">
            <div className="relative h-8 w-8 overflow-hidden rounded-full border border-white/20 ring-1 ring-white/10 transition-all duration-500 group-hover:ring-white/40">
              <img src={portrait.url} alt="Omid Matloobian" className="h-full w-full object-cover" loading="eager" />
            </div>
            <div className="hidden font-mono text-[11px] uppercase tracking-[0.3em] text-white/70 sm:block">
              Omid<span className="text-white/30">/</span>Matloobian
            </div>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((n, i) => (
              <a
                key={n.href}
                href={n.href}
                data-cursor="hover"
                className="group relative px-4 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-white"
              >
                <span className="mr-2 text-white/30">0{i + 1}</span>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 lg:flex lg:items-center lg:gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
              </span>
              {now || "Live"}
            </div>
            <a
              href="#contact"
              data-cursor="hover"
              className="group relative hidden overflow-hidden rounded-full border border-white/20 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-white transition-colors hover:text-black md:block"
            >
              <span className="relative z-10">Let's talk</span>
              <span className="absolute inset-0 -z-0 origin-bottom translate-y-full bg-white transition-transform duration-500 group-hover:translate-y-0" />
            </a>
            <button
              aria-label="Menu"
              onClick={() => setOpen((s) => !s)}
              data-cursor="hover"
              className="flex h-9 w-9 items-center justify-center md:hidden"
            >
              <div className="flex flex-col gap-1.5">
                <span className={`h-px w-5 bg-white transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
                <span className={`h-px w-5 bg-white transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-x-0 top-16 z-40 border-b border-white/10 bg-black/95 backdrop-blur-2xl md:hidden"
        >
          <div className="flex flex-col p-6">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/5 py-4 font-display text-2xl text-white"
              >
                {n.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
}
