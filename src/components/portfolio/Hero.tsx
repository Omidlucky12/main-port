import { motion, useScroll, useTransform } from "framer-motion";
import { lazy, Suspense, useEffect, useRef, useState } from "react";

const Hero3DScene = lazy(() =>
  import("./Hero3DScene").then((m) => ({ default: m.Hero3DScene })),
);

const ROLES = ["Software Engineer", "Network Engineer", "Cybersecurity Specialist", "DevOps Engineer"];

function SplitChars({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline-block">
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: delay + i * 0.025, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
          style={{ whiteSpace: c === " " ? "pre" : "normal" }}
        >
          {c}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const mouse = useRef({ x: 0, y: 0 });
  const wrapRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start start", "end start"] });
  const yShift = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    setMounted(true);
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -((e.clientY / window.innerHeight) * 2 - 1);
      mouse.current.x = x;
      mouse.current.y = y;
    };
    window.addEventListener("mousemove", onMove);
    const i = setInterval(() => setRoleIdx((v) => (v + 1) % ROLES.length), 2400);
    return () => {
      window.removeEventListener("mousemove", onMove);
      clearInterval(i);
    };
  }, []);

  return (
    <section ref={wrapRef} id="hero" className="relative h-[100svh] w-full overflow-hidden">
      {/* 3D layer */}
      <motion.div style={{ scale, y: yShift, opacity }} className="absolute inset-0">
        {mounted && (
          <Suspense fallback={<div className="h-full w-full bg-black" />}>
            <Hero3DScene mouse={mouse} />
          </Suspense>
        )}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,black_85%)]" />
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" />
        <div className="noise pointer-events-none absolute inset-0 opacity-60" />

        {/* Premium animated light sweep */}
        <motion.div
          aria-hidden
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent blur-2xl"
        />
      </motion.div>


      {/* Top meta strip */}
      <div className="pointer-events-none absolute inset-x-0 top-20 z-10 flex items-center justify-between px-6 font-mono text-[10px] uppercase tracking-[0.4em] text-white/40 lg:px-12">
        <div>Portfolio · v.2026.1</div>
        <div className="hidden sm:block">N 35.6892° / E 51.3890°</div>
      </div>

      {/* Foreground content */}
      <motion.div
        style={{ opacity }}
        className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.4em] text-white/70 backdrop-blur-md"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
          </span>
          Available for select engagements — 2026
        </motion.div>

        <h1 className="font-display font-light leading-[0.95] tracking-tighter text-[16vw] sm:text-[13vw] lg:text-[11rem] xl:text-[13rem] 2xl:text-[15rem] max-w-full">
          <div className="px-4 pb-[0.2em] text-[#D8DCE3] lg:text-white lg:[text-shadow:0_4px_30px_rgba(0,0,0,0.35)] overflow-visible">
            <SplitChars text="HyperVoid" delay={0.3} />
          </div>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-[44rem] text-balance font-light text-sm leading-relaxed text-white/65 sm:mt-8 sm:text-base lg:mt-10 lg:text-lg"
        >
          Engineer at the intersection of{" "}
          <span className="text-white/90">code</span>,{" "}
          <span className="text-white/90">networks</span>, and{" "}
          <span className="text-white/90">security</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-8 flex h-7 items-center gap-4 font-mono text-[11px] uppercase tracking-[0.5em] text-white/80 sm:text-xs lg:mt-12 lg:text-sm"
        >
          <span className="h-px w-10 bg-white/40 lg:w-16" />
          <div className="relative h-7 min-w-[14rem] overflow-hidden text-center sm:min-w-[18rem]">
            {ROLES.map((r, i) => (
              <motion.div
                key={r}
                initial={false}
                animate={{ y: (i - roleIdx) * 28, opacity: i === roleIdx ? 1 : 0.0 }}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-x-0 top-0"
                style={{ color: r === "Cybersecurity Specialist" ? "#B8BDC7" : "#ffffff" }}
              >
                {r}
              </motion.div>
            ))}
            <span className="invisible">{ROLES[0]}</span>
          </div>
          <span className="h-px w-10 bg-white/40 lg:w-16" />
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.55, duration: 0.8 }}
          className="pointer-events-auto mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            data-cursor="hover"
            className="group relative overflow-hidden rounded-full bg-white px-8 py-4 font-mono text-xs uppercase tracking-[0.3em] text-black"
          >
            <span className="relative z-10">View Selected Work</span>
            <span className="absolute inset-0 -z-0 translate-y-full bg-black transition-transform duration-500 group-hover:translate-y-0" />
            <span className="absolute inset-0 z-10 flex items-center justify-center text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              View Selected Work →
            </span>
          </a>
          <a
            href="#contact"
            data-cursor="hover"
            className="group relative overflow-hidden rounded-full border border-white/30 px-8 py-4 font-mono text-xs uppercase tracking-[0.3em] text-white"
          >
            <span className="relative z-10 transition-colors duration-500 group-hover:text-black">Initiate Contact</span>
            <span className="absolute inset-0 -z-0 translate-y-full bg-white transition-transform duration-500 group-hover:translate-y-0" />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">Scroll</span>
        <div className="relative h-12 w-px overflow-hidden bg-white/15">
          <motion.div
            className="absolute inset-x-0 top-0 h-4 bg-white"
            animate={{ y: [-16, 48] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
