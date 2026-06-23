import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
} from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function Particles({ count = 220, scrollingRef }: { count?: number; scrollingRef: React.MutableRefObject<boolean> }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 7;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(p) * Math.cos(t);
      arr[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      arr[i * 3 + 2] = r * Math.cos(p);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const d = scrollingRef.current ? delta * 0.5 : delta;
    ref.current.rotation.y += d * 0.03;
  });

  return (
    <points ref={ref} frustumCulled>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        color="#ffffff"
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function DNA({
  mouse,
  scrollingRef,
  isMobile,
  isDesktop,
}: {
  mouse: React.MutableRefObject<{ x: number; y: number }>;
  scrollingRef: React.MutableRefObject<boolean>;
  isMobile: boolean;
  isDesktop: boolean;
}) {
  const group = useRef<THREE.Group>(null!);

  const { strandGeo, rungs } = useMemo(() => {
    const turns = 3.2;
    const height = 6.2;
    const radius = 0.85;
    const segments = isMobile ? 180 : 240;
    const tubularRadial = isMobile ? 10 : 12;

    const makeStrand = (phase: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const a = t * Math.PI * 2 * turns + phase;
        const y = (t - 0.5) * height;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      return new THREE.TubeGeometry(curve, segments, 0.07, tubularRadial, false);
    };

    const strandA = makeStrand(0);
    const strandB = makeStrand(Math.PI);

    const rungCount = 26;
    const rungs: { pos: [number, number, number]; rot: [number, number, number]; len: number }[] = [];
    for (let i = 0; i < rungCount; i++) {
      const t = (i + 0.5) / rungCount;
      const a = t * Math.PI * 2 * turns;
      const y = (t - 0.5) * height;
      const x1 = Math.cos(a) * radius;
      const z1 = Math.sin(a) * radius;
      const x2 = Math.cos(a + Math.PI) * radius;
      const z2 = Math.sin(a + Math.PI) * radius;
      const mx = (x1 + x2) / 2;
      const mz = (z1 + z2) / 2;
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.sqrt(dx * dx + dz * dz);
      const angle = Math.atan2(dz, dx);
      rungs.push({ pos: [mx, y, mz], rot: [0, -angle, Math.PI / 2], len });
    }

    return { strandGeo: { a: strandA, b: strandB }, rungs };
  }, [isMobile]);

  useFrame((_, delta) => {
    if (!group.current) return;
    const d = Math.min(delta, 0.05);
    group.current.rotation.y += d * 0.1;
  });

  const material = (
    <meshStandardMaterial
      color="#28282B"
      roughness={isDesktop ? 0.35 : isMobile ? 0.25 : 0.18}
      metalness={isDesktop ? 0.7 : 0.92}
      envMapIntensity={isDesktop ? 0.8 : 1.2}
    />
  );

  return (
    <group ref={group} rotation={[0, 0, 0]} scale={isDesktop ? 0.82 : 1}>
      <mesh geometry={strandGeo.a}>{material}</mesh>
      <mesh geometry={strandGeo.b}>{material}</mesh>
      {rungs.map((r, i) => (
        <mesh key={i} position={r.pos} rotation={r.rot}>
          <cylinderGeometry args={[0.045, 0.045, r.len, isMobile ? 10 : 12]} />
          {material}
        </mesh>
      ))}
    </group>
  );
}

export function Hero3DScene({
  mouse,
}: {
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const [active, setActive] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const scrollingRef = useRef(false);
  const [dpr, setDpr] = useState<[number, number]>([0.75, 1.25]);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mobile =
      typeof window !== "undefined" &&
      (window.matchMedia("(max-width: 768px)").matches ||
        /Android|iPhone|iPad|iPod/i.test(navigator.userAgent));
    const desktop = typeof window !== "undefined" && window.innerWidth >= 1024;
    setIsMobile(mobile);
    setIsDesktop(desktop);
    setDpr(mobile ? [1, 1.75] : [1, 1.5]);
  }, []);

  useEffect(() => {
    if (!wrapRef.current) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.01 },
    );
    io.observe(wrapRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | null = null;
    const onScroll = () => {
      scrollingRef.current = true;
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => {
        scrollingRef.current = false;
      }, 120);
    };
    const opts: AddEventListenerOptions = { passive: true };
    window.addEventListener("scroll", onScroll, opts);
    window.addEventListener("touchmove", onScroll, opts);
    window.addEventListener("wheel", onScroll, opts);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchmove", onScroll);
      window.removeEventListener("wheel", onScroll);
      if (timeout) clearTimeout(timeout);
    };
  }, []);

  const frameloop: "always" | "never" = active ? "always" : "never";

  return (
    <div
      ref={wrapRef}
      className="h-full w-full"
      style={{
        contain: "layout paint style",
        touchAction: "pan-y",
        pointerEvents: "none",
      }}
    >
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, isDesktop ? 7.2 : 6.4], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        shadows={false}
        frameloop={frameloop}
      >
        <color attach="background" args={["#000000"]} />
        <fog attach="fog" args={["#000000", 7, 17]} />

        <ambientLight intensity={0.55} />
        <directionalLight position={[5, 6, 5]} intensity={1.2} color="#ffffff" />
        {!isMobile && (
          <directionalLight position={[-5, -2, -4]} intensity={0.5} color="#cfd6e0" />
        )}

        <Suspense fallback={null}>
          <DNA mouse={mouse} scrollingRef={scrollingRef} isMobile={isMobile} isDesktop={isDesktop} />
          {!isMobile && <Particles scrollingRef={scrollingRef} count={120} />}
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
