"use client";

import { Loader2, Wifi, AlertTriangle, CheckCircle2, RotateCcw } from "lucide-react";
import type { UploadFeedback } from "@/lib/data/media-actions";

interface Props {
  feedback: UploadFeedback;
  onRetry?: () => void;
}

export function UploadStatusBadge({ feedback, onRetry }: Props) {
  if (feedback.stage === "idle") return null;

  const isBusy = ["compressing", "uploading", "saving"].includes(feedback.stage);
  const isSlow = feedback.stage === "slow";
  const isErr = feedback.stage === "error";
  const isDone = feedback.stage === "done";

  const tone = isErr
    ? "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
    : isSlow
      ? "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
      : isDone
        ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
        : "border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-200";

  return (
    <div className={`rounded-xl border px-3 py-2 text-start text-[11px] space-y-1 ${tone}`}>
      <div className="flex items-center justify-between gap-2 font-black">
        <span className="inline-flex items-center gap-1.5">
          {isBusy && <Loader2 size={13} className="animate-spin shrink-0" />}
          {isSlow && <Wifi size={13} className="animate-pulse shrink-0" />}
          {isErr && <AlertTriangle size={13} className="shrink-0" />}
          {isDone && <CheckCircle2 size={13} className="shrink-0" />}
          <span>{feedback.detail}</span>
        </span>
        {isErr && onRetry && (
          <button type="button" onClick={(e) => { e.stopPropagation(); onRetry(); }} className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-rose-700 cursor-pointer"><RotateCcw size={11} /> إعادة المحاولة</button>
        )}
      </div>
      {feedback.suggestion && <p className="text-[10px] opacity-85">{feedback.suggestion}</p>}
    </div>
  );
}
