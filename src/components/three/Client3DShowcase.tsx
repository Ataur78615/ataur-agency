"use client";

import dynamic from "next/dynamic";
import type { AutomationSceneId } from "@/lib/automation3dData";

const Lazy3DCanvas = dynamic(() => import("@/components/three/Lazy3DCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[208px] rounded-2xl border border-slate-200/90 dark:border-white/10 bg-gradient-to-br from-slate-50 via-white to-blue-50/70 dark:from-[#0b1530] dark:via-[#081024] dark:to-[#0d1c3d] animate-pulse" />
  ),
});

interface Client3DShowcaseProps {
  sceneId: AutomationSceneId;
  badgeText?: string;
  heightClass?: string;
}

export default function Client3DShowcase({
  sceneId,
  badgeText,
  heightClass = "h-52",
}: Client3DShowcaseProps) {
  return (
    <div className={`w-full ${heightClass}`}>
      <Lazy3DCanvas
        sceneId={sceneId}
        badgeText={badgeText}
        heightClass={heightClass}
      />
    </div>
  );
}
