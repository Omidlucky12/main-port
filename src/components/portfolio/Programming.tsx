import { Reveal, SectionHeader } from "./SectionHeader";

const SNIPPETS = [
  {
    lang: "TypeScript",
    title: "Type-safe edge cache",
    code: `export const cached = <T,>(
  key: string, ttl: number,
  fn: () => Promise<T>
): Promise<T> => {
  const hit = store.get<T>(key)
  if (hit) return Promise.resolve(hit)
  return fn().then((v) => (store.set(key, v, ttl), v))
}`,
  },
  {
    lang: "Python",
    title: "Anomaly score",
    code: `def score(series: list[float]) -> float:
    mu = mean(series)
    sd = stdev(series) or 1e-9
    return abs((series[-1] - mu) / sd)`,
  },
  {
    lang: "Bash",
    title: "Fleet hardening",
    code: `for host in $(cat fleet.txt); do
  ssh "$host" 'sudo /opt/cis/apply.sh --profile=lvl2' \\
    | tee -a /var/log/hardening/$(date +%F).log
done`,
  },
];

const REPOS = [
  { name: "edge-cache", desc: "Typed multi-tier cache with edge sync.", stars: "1.2k", lang: "TypeScript" },
  { name: "netscope", desc: "Read-only network observability CLI.", stars: "740", lang: "Go" },
  { name: "wazuh-rules", desc: "Curated detection rules for SOC teams.", stars: "510", lang: "YAML" },
  { name: "pyforge", desc: "Composable build pipelines in pure Python.", stars: "320", lang: "Python" },
];

export function Programming() {
  return (
    <section id="programming" className="relative border-t border-white/[0.06] px-6 py-32 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1800px]">
        <SectionHeader
          index="09"
          label="Programming"
          title={
            <>
              Code that earns<br />its keep.
            </>
          }
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="grid gap-4">
              {SNIPPETS.map((s) => (
                <div
                  key={s.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent"
                >
                  <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.02] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
                    <span>{s.title}</span>
                    <span className="rounded-full border border-white/15 px-2 py-0.5 text-white/70">{s.lang}</span>
                  </div>
                  <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-white/90">
                    <code>{s.code}</code>
                  </pre>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.15}>
            <div className="space-y-3">
              {REPOS.map((r) => (
                <a
                  key={r.name}
                  href="#contact"
                  data-cursor="hover"
                  className="group block rounded-xl border border-white/10 bg-white/[0.02] p-6 transition-all hover:border-white/30"
                >
                  <div className="flex items-baseline justify-between">
                    <div className="font-display text-xl text-white">/{r.name}</div>
                    <div className="font-mono text-[11px] text-white/40">★ {r.stars}</div>
                  </div>
                  <p className="mt-2 text-sm text-white/55">{r.desc}</p>
                  <div className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    {r.lang}
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
