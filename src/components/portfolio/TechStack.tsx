import { useRef } from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Reveal, SectionHeader } from "./SectionHeader";

type Tech = { name: string; category: string };

const STACK: Tech[] = [
  { name: "TypeScript", category: "Language" },
  { name: "Python", category: "Language" },
  { name: "Go", category: "Language" },
  { name: "Rust", category: "Language" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Node.js", category: "Runtime" },
  { name: "Postgres", category: "Database" },
  { name: "Redis", category: "Cache" },
  { name: "ClickHouse", category: "Analytics" },
  { name: "Kafka", category: "Streaming" },
  { name: "gRPC", category: "Protocol" },
  { name: "Docker", category: "Container" },
  { name: "Kubernetes", category: "Orchestration" },
  { name: "Terraform", category: "IaC" },
  { name: "Ansible", category: "Config" },
  { name: "Cisco IOS", category: "Network" },
  { name: "MikroTik", category: "Network" },
  { name: "WireGuard", category: "VPN" },
  { name: "BGP", category: "Routing" },
  { name: "OSPF", category: "Routing" },
  { name: "Linux", category: "OS" },
  { name: "eBPF", category: "Kernel" },
  { name: "Suricata", category: "IDS" },
  { name: "Wazuh", category: "SIEM" },
  { name: "OPA", category: "Policy" },
  { name: "AWS", category: "Cloud" },
  { name: "GCP", category: "Cloud" },
  { name: "Cloudflare", category: "Edge" },
  { name: "OpenTelemetry", category: "Observability" },
  { name: "Grafana", category: "Observability" },
  { name: "Prometheus", category: "Metrics" },
];

export function TechStack() {
  const autoplay = useRef(
    Autoplay({ delay: 2200, stopOnInteraction: false, stopOnMouseEnter: true }),
  );

  return (
    <section
      id="stack"
      className="relative overflow-hidden border-t border-white/[0.06] px-6 py-32 lg:px-12 lg:py-40"
    >
      <div className="mx-auto max-w-[1800px]">
        <SectionHeader
          index="06"
          label="Technology"
          title={
            <>
              The stack,
              <br />
              sharpened over years.
            </>
          }
          description="Tools chosen for leverage. Replaced when something better earns its way in."
        />

        <Reveal>
          <Carousel
            opts={{ align: "start", loop: true, dragFree: true }}
            plugins={[autoplay.current]}
            className="relative"
          >
            <CarouselContent className="-ml-4">
              {STACK.map((t, i) => (
                <CarouselItem
                  key={t.name}
                  className="basis-2/3 pl-4 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
                >
                  <div
                    data-cursor="hover"
                    className="group relative flex aspect-square flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-5 transition-all duration-500 hover:border-white/40 hover:from-white/[0.08]"
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-[10px] tracking-[0.3em] text-white/30">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/40">
                        {t.category}
                      </span>
                    </div>

                    <div>
                      <div className="font-display text-2xl font-light tracking-tight text-white sm:text-3xl">
                        {t.name}
                      </div>
                      <div className="mt-3 h-px w-8 bg-white/30 transition-all duration-500 group-hover:w-full group-hover:bg-white" />
                    </div>

                    {/* Hover sheen */}
                    <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Edge fades */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent" />

            <CarouselPrevious
              data-cursor="hover"
              className="left-2 h-12 w-12 border-white/20 bg-black/60 text-white backdrop-blur-md hover:bg-white hover:text-black"
            />
            <CarouselNext
              data-cursor="hover"
              className="right-2 h-12 w-12 border-white/20 bg-black/60 text-white backdrop-blur-md hover:bg-white hover:text-black"
            />
          </Carousel>
        </Reveal>
      </div>

      {/* Marquee */}
      <div className="relative mt-24 overflow-hidden border-y border-white/10 py-8">
        <div className="flex w-max animate-marquee gap-16 whitespace-nowrap font-display text-5xl font-light text-white/80 sm:text-7xl">
          {[...STACK, ...STACK].map((s, i) => (
            <span key={i} className="flex items-center gap-16">
              {s.name}
              <span className="text-white/20">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
