import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import { Navigation } from "@/components/portfolio/Navigation";
import { CustomCursor } from "@/components/portfolio/CustomCursor";
import { Loader } from "@/components/portfolio/Loader";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Experience, Certifications } from "@/components/portfolio/Experience";
import { TechStack } from "@/components/portfolio/TechStack";
import { Networking } from "@/components/portfolio/Networking";
import { SketchUp } from "@/components/portfolio/SketchUp";
import { Programming } from "@/components/portfolio/Programming";
import { Contact } from "@/components/portfolio/Contact";

const Chatbot = lazy(() =>
  import("@/components/portfolio/Chatbot").then((m) => ({ default: m.Chatbot })),
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HyperVoid — Engineer at the intersection of code, networks & security" },
      {
        name: "description",
        content:
          "HyperVoid — engineering portfolio of Omid Matloobian: software, network infrastructure, cybersecurity and DevOps. Building resilient, observable systems.",
      },
      { property: "og:title", content: "HyperVoid — Engineering Portfolio" },
      {
        property: "og:description",
        content:
          "Engineer at the intersection of code, networks, and security. A 2026 portfolio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#000000" },
    ],
  }),
  component: Home,
});

function Home() {
  const [ready, setReady] = useState(false);

  return (
    <div className="relative min-h-screen bg-black text-white">
      <Loader onDone={() => setReady(true)} />
      <CustomCursor />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <TechStack />
        <Networking />
        <SketchUp />
        <Programming />
        <Contact />
      </main>
      {ready && (
        <Suspense fallback={null}>
          <Chatbot />
        </Suspense>
      )}
    </div>
  );
}
