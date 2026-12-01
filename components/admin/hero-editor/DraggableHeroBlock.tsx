"use client";

import { useRef, useState } from "react";
import { Move, X } from "lucide-react";
import type { HeroPos } from "@/types/hero-config";

interface Props {
  label: string;
  pos: HeroPos;
  containerRef: React.RefObject<HTMLDivElement | null>;
  onMove: (pos: HeroPos) => void;
  onRemove?: () => void;
  children: React.ReactNode;
}

export function DraggableHeroBlock({ label, pos, containerRef, onMove, onRemove, children }: Props) {
  const [dragging, setDragging] = useState(false);
  const activeRef = useRef(false);

  const updatePos = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = Math.min(82, Math.max(18, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(84, Math.max(16, ((clientY - rect.top) / rect.height) * 100));
    onMove({ x: Math.round(x), y: Math.round(y) });
  };

  return (
    <div
      style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: "translate(-50%, -50%)" }}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("input,textarea,button")) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        activeRef.current = true;
        setDragging(true);
      }}
      onPointerMove={(e) => { if (activeRef.current) updatePos(e.clientX, e.clientY); }}
      onPointerUp={(e) => { if (activeRef.current) { e.currentTarget.releasePointerCapture(e.pointerId); activeRef.current = false; setDragging(false); } }}
      className={`group absolute z-20 max-w-[440px] touch-none select-none rounded-2xl border-2 p-2.5 transition-shadow ${dragging ? "cursor-grabbing border-emerald-400 bg-emerald-500/20 shadow-2xl ring-4 ring-emerald-500/25" : "cursor-grab border-dashed border-emerald-400/70 hover:border-emerald-400 hover:bg-slate-950/15"}`}
    >
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-700 px-2.5 py-0.5 text-[10px] font-bold text-white shadow"><Move size={11} /> اسحب: {label}</span>
        {onRemove && <button type="button" onClick={(e) => { e.stopPropagation(); onRemove(); }} className="inline-flex items-center gap-0.5 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white hover:bg-rose-700 cursor-pointer"><X size={11} /> حذف</button>}
      </div>
      {children}
    </div>
  );
}
