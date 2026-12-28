"use client";

import React, { Component, Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Workflow, ShieldCheck, Building2, HeartPulse, GraduationCap, Hotel } from "lucide-react";
import type { AutomationSceneId } from "@/lib/automation3dData";
import AutomationSceneContent from "@/components/three/AutomationScenes";

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function FallbackIcon({ sceneId }: { sceneId: AutomationSceneId }) {
  switch (sceneId) {
    case "security-audit":
    case "pentest":
    case "hardening":
      return <ShieldCheck size={32} className="text-blue-600" />;
    case "real-estate":
      return <Building2 size={32} className="text-blue-600" />;
    case "healthcare":
      return <HeartPulse size={32} className="text-blue-600" />;
    case "education":
      return <GraduationCap size={32} className="text-blue-600" />;
    case "hospitality":
      return <Hotel size={32} className="text-blue-600" />;
    default:
      return <Workflow size={32} className="text-blue-600" />;
  }
}

class CanvasErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface Lazy3DCanvasProps {
  sceneId: AutomationSceneId;
  badgeText?: string;
  heightClass?: string;
}

export default function Lazy3DCanvas({
  sceneId,
  badgeText,
  heightClass = "h-52",
}: Lazy3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateVisibility = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 900;
      const inView = rect.top < vh + 180 && rect.bottom > -180;
      setIsVisible(inView);
      if (inView) {
        setHasEnteredView(true);
      }
    };

    const rafId = window.requestAnimationFrame(updateVisibility);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setIsVisible(entry.isIntersecting);
            if (entry.isIntersecting) {
              setHasEnteredView(true);
            }
          }
        },
        { rootMargin: "180px" }
      );
      observer.observe(el);
    }

    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  const fallbackView = (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-center px-4">
      <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
        <FallbackIcon sceneId={sceneId} />
      </div>
      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
        {reducedMotion ? "Static Reduced-Motion Preview" : "Interactive 3D Workflow"}
      </p>
    </div>
  );

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${heightClass} rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/10 bg-gradient-to-br from-slate-50 via-white to-blue-50/70 dark:from-[#0b1530] dark:via-[#081024] dark:to-[#0d1c3d] shadow-inner select-none`}
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35 dark:opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(37, 99, 235, 0.25) 1px, transparent 0)",
          backgroundSize: "20px 20px",
        }}
      />

      {badgeText && (
        <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-white/85 dark:bg-slate-900/80 backdrop-blur-md border border-blue-200/80 dark:border-blue-500/30 text-[10px] font-bold text-blue-700 dark:text-blue-300 shadow-sm pointer-events-none">
          {badgeText}
        </span>
      )}

      {!reducedMotion && hasEnteredView ? (
        <CanvasErrorBoundary fallback={fallbackView}>
          <Canvas
            dpr={[1, 2]}
            frameloop={isVisible ? "always" : "never"}
            camera={{ position: [0, 0.35, 4.35], fov: 44 }}
            gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          >
            <ambientLight intensity={1.15} />
            <directionalLight position={[4, 6, 5]} intensity={1.6} color="#ffffff" />
            <directionalLight position={[-4, -2, 3]} intensity={0.9} color="#2563eb" />
            <pointLight position={[0, 2, 2]} intensity={0.8} color="#38bdf8" />
            <Suspense fallback={null}>
              <AutomationSceneContent sceneId={sceneId} />
            </Suspense>
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableDamping
              dampingFactor={0.08}
              minPolarAngle={Math.PI / 3}
              maxPolarAngle={(2 * Math.PI) / 3}
            />
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        fallbackView
      )}

      <span className="absolute bottom-2.5 right-3 z-10 text-[10px] font-semibold text-slate-500/90 dark:text-slate-400 pointer-events-none">
        Interactive 3D • Drag to rotate
      </span>
    </div>
  );
}
