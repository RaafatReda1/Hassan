"use client";

import { useRef, useState } from "react";
import { Move } from "lucide-react";
import type { HeroPos } from "@/types/hero-config";

interface Props {
  label: string;
  pos: HeroPos;
  containerRef: React.RefObject<HTMLDivElement | null>;
  onMove: (pos: HeroPos) => void;
  children: React.ReactNode;
}

export function DraggableHeroBlock({ label, pos, containerRef, onMove, children }: Props) {
  const [dragging, setDragging] = useState(false);
  const startRef = useRef(false);

  const updatePos = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = Math.min(88, Math.max(12, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(88, Math.max(12, ((clientY - rect.top) / rect.height) * 100));
    onMove({ x: Math.round(x), y: Math.round(y) });
  };

  return (
    <div
      style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: "translate(-50%, -50%)" }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        startRef.current = true;
        setDragging(true);
      }}
      onPointerMove={(e) => { if (startRef.current) updatePos(e.clientX, e.clientY); }}
      onPointerUp={(e) => {
        e.currentTarget.releasePointerCapture(e.pointerId);
        startRef.current = false;
        setDragging(false);
      }}
      className={`group absolute z-20 max-w-[85%] touch-none select-none rounded-2xl border-2 p-2 transition-shadow ${dragging ? "cursor-grabbing border-emerald-500 bg-emerald-500/15 shadow-xl ring-4 ring-emerald-500/20" : "cursor-grab border-dashed border-emerald-400/70 hover:border-emerald-500 hover:bg-emerald-500/10"}`}
    >
      <div className="mb-1 inline-flex items-center gap-1 rounded-full bg-emerald-700 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
        <Move size={11} /> <span>اسحب: {label}</span>
      </div>
      {children}
    </div>
  );
}
