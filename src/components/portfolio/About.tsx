import { SectionHeader } from "./SectionHeader";

const PARAGRAPHS = [
  {
    text: "I design and ship systems that are fast, observable, and resilient. My work spans the entire stack — from kernel-level network tuning and zero-trust architecture, to typed React interfaces and CI/CD pipelines that ship dozens of releases a week.",
    className: "",
  },
  {
    text: "I treat infrastructure as a product: opinionated, documented, and measured. Every line of code, every router config, every firewall rule has to earn its place.",
    className: "",
  },
  {
    text: "Currently focused on platform engineering, secure-by-default infrastructure, and AI-augmented developer workflows.",
    className: "text-white/40",
  },
];

function StaggeredParagraphs() {
  return (
    <div className="space-y-6 text-lg leading-relaxed text-white/70 sm:text-xl">
      {PARAGRAPHS.map((p, i) => (
        <p key={i} className={p.className}>
          {p.text}
        </p>
      ))}
    </div>
  );
}

const FACTS = [
  { k: "Years building systems", v: "9+" },
  { k: "Production deployments", v: "120+" },
  { k: "Network nodes managed", v: "400+" },
  { k: "Incidents resolved", v: "230+" },
];

export function About() {
  return (
    <section id="about" className="relative border-t border-white/[0.06] px-6 py-32 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1800px]">
        <SectionHeader
          index="01"
          label="About"
          title={
            <>
              Engineer at the intersection of <span className="text-stroke">code</span>, networks, and <span className="text-stroke">security</span>.
            </>
          }
        />
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <StaggeredParagraphs />
          </div>

          <div className="lg:col-span-5">
            <div className="glass rounded-2xl p-1">
              <div className="grid grid-cols-2 divide-x divide-y divide-white/5 overflow-hidden rounded-xl">
                {FACTS.map((f) => (
                  <div key={f.k} className="group relative p-8 transition-colors hover:bg-white/[0.03]">
                    <div className="font-display text-5xl font-light text-white">{f.v}</div>
                    <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">{f.k}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/5">
              {["Engineering", "Security", "Networks"].map((s) => (
                <div key={s} className="bg-black px-4 py-5 text-center">
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">{s}</div>
                  <div className="mt-2 font-display text-2xl text-white">∞</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
