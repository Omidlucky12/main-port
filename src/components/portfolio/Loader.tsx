import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    let raf = 0;
    let p = 0;
    const tick = () => {
      p += Math.random() * 5 + 2;
      if (p >= 100) {
        p = 100;
        setPct(100);
        setTimeout(() => {
          setHide(true);
          setTimeout(onDone, 900);
        }, 350);
        return;
      }
      setPct(Math.floor(p));
      raf = requestAnimationFrame(() => setTimeout(tick, 60));
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!hide && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-black"
        >
          <div className="grid-bg absolute inset-0 opacity-50" />
          <div className="noise absolute inset-0" />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="relative z-10 mb-12 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.4em] text-white/50"
          >
            <span className="h-px w-10 bg-white/40" />
            Initializing Experience
          </motion.div>

          <div className="relative z-10 font-display text-7xl font-light tabular-nums text-white sm:text-9xl">
            {String(pct).padStart(3, "0")}
            <span className="ml-1 align-top text-2xl text-white/40 sm:text-3xl">%</span>
          </div>

          <div className="relative z-10 mt-10 h-px w-72 overflow-hidden bg-white/10 sm:w-96">
            <motion.div
              className="h-full bg-white"
              style={{ width: `${pct}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>

          <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.4em] text-white/30">
            Omid Matloobian — Portfolio · 2026
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
