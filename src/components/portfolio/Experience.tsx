import { Reveal, SectionHeader } from "./SectionHeader";

const EXP = [
  {
    period: "2023 — Now",
    role: "Lead Platform Engineer",
    org: "Independent / Contract",
    body: "Designing and operating multi-region platforms, zero-trust networks, and security automation for SaaS, fintech, and ISP clients.",
  },
  {
    period: "2021 — 2023",
    role: "Senior Network & Security Engineer",
    org: "Confidential ISP",
    body: "Owned a nation-wide MPLS backbone and a security operations program covering 400+ devices and 50k+ subscribers.",
  },
  {
    period: "2019 — 2021",
    role: "Full-stack Engineer",
    org: "Product Studio",
    body: "Shipped TypeScript / React products end-to-end, from API design to CI/CD, with a focus on performance and DX.",
  },
  {
    period: "2017 — 2019",
    role: "Systems Administrator",
    org: "Enterprise IT",
    body: "Linux fleets, virtualization, and the first generation of automation playbooks that compound to this day.",
  },
];

const CERTS = [
  { name: "Cisco CCNA Security", code: "200-301", year: "2022" },
  { name: "MikroTik MTCNA / MTCRE", code: "Routing", year: "2021" },
  { name: "CompTIA Security+", code: "SY0-601", year: "2022" },
  { name: "Linux Foundation LFCS", code: "Sysadmin", year: "2020" },
  { name: "AWS Solutions Architect", code: "Associate", year: "2023" },
  { name: "Certified Kubernetes Admin", code: "CKA", year: "2024" },
];

export function Experience() {
  return (
    <section id="experience" className="relative border-t border-white/[0.06] px-6 py-32 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1800px]">
        <SectionHeader
          index="04"
          label="Trajectory"
          title={
            <>
              A decade<br />of compounding craft.
            </>
          }
        />

        <div className="relative grid gap-2 lg:grid-cols-12">
          <div className="absolute left-0 top-0 hidden h-full w-px bg-white/10 lg:left-[8.33%] lg:block" />
          {EXP.map((e, i) => (
            <Reveal key={e.role} delay={i * 0.08} className="contents">
              <div className="lg:col-span-2 lg:pr-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">{e.period}</div>
              </div>
              <div className="relative mb-12 pl-6 lg:col-span-10 lg:mb-16 lg:pl-12">
                <div className="absolute left-0 top-2 hidden h-2 w-2 rounded-full bg-white lg:block" />
                <div className="absolute left-0 top-3 h-px w-4 bg-white/20 lg:hidden" />
                <h3 className="font-display text-2xl font-light text-white sm:text-3xl">{e.role}</h3>
                <div className="mt-1 font-mono text-xs uppercase tracking-[0.3em] text-white/50">{e.org}</div>
                <p className="mt-4 max-w-2xl text-white/60">{e.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="relative border-t border-white/[0.06] bg-black px-6 py-32 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1800px]">
        <SectionHeader
          index="05"
          label="Credentials"
          title={
            <>
              Certified<br />where it counts.
            </>
          }
        />
        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {CERTS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.05}>
              <div className="group relative h-full bg-black p-8 transition-colors hover:bg-white/[0.03]" data-cursor="hover">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                  <span>{c.code}</span>
                  <span>{c.year}</span>
                </div>
                <div className="mt-8 font-display text-2xl font-light text-white">{c.name}</div>
                <div className="mt-6 h-px w-12 bg-white/30 transition-all duration-500 group-hover:w-full group-hover:bg-white" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
