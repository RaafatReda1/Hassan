"use client";

import { useEffect, useRef, useState } from "react";
import { DEFAULT_IMAGE_EDIT, drawEditedImage, exportCanvasAsFile, type ImageEditState } from "@/lib/utils/render-edited-image";
import { removeBgWithAI, type BgAiProgress, type BgAiQuality } from "@/lib/utils/remove-image-bg";
import { uploadMediaFile, getMediaUrl, type UploadFeedback } from "@/lib/data/media-actions";

export function useImageStudio(src: string, onApply: (u: string) => void, onClose: () => void) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [activeSrc, setActiveSrc] = useState(src);
  const [st, setSt] = useState<ImageEditState>(DEFAULT_IMAGE_EDIT);
  const [loaded, setLoaded] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);
  const [aiProg, setAiProg] = useState<BgAiProgress | null>(null);
  const [aiErr, setAiErr] = useState("");
  const [feedback, setFeedback] = useState<UploadFeedback>({ stage: "idle" });

  useEffect(() => {
    setLoaded(false);
    const img = new Image(); img.crossOrigin = "anonymous";
    img.onload = () => { imgRef.current = img; setLoaded(true); };
    img.src = activeSrc;
  }, [activeSrc]);

  useEffect(() => {
    if (loaded && imgRef.current && canvasRef.current) drawEditedImage(canvasRef.current, imgRef.current, st);
  }, [loaded, st]);

  useEffect(() => () => { if (activeSrc.startsWith("blob:")) URL.revokeObjectURL(activeSrc); }, [activeSrc]);

  const handleRunAi = async (q: BgAiQuality) => {
    setAiBusy(true); setAiErr("");
    try { const url = await removeBgWithAI(src, q, setAiProg); setActiveSrc(url); }
    catch (e) { setAiErr(e instanceof Error ? `تعذر العزل: ${e.message}` : "تأكد من الاتصال بالإنترنت لتحميل نموذج الذكاء الاصطناعي."); }
    finally { setAiBusy(false); }
  };

  const handleSave = async () => {
    if (!canvasRef.current) return;
    const file = await exportCanvasAsFile(canvasRef.current, activeSrc !== src);
    if (!file) return;
    const asset = await uploadMediaFile(file, setFeedback);
    if (asset) { onApply(getMediaUrl(asset.storage_path)); onClose(); }
  };

  const resetAll = () => { setSt(DEFAULT_IMAGE_EDIT); setActiveSrc(src); setAiProg(null); setAiErr(""); };
  const undoCutout = () => { setActiveSrc(src); setAiProg(null); };
  const saving = ["compressing", "uploading", "slow", "saving"].includes(feedback.stage);
  return { canvasRef, st, setSt, loaded, aiBusy, aiProg, aiErr, feedback, saving, hasCutout: activeSrc !== src, handleRunAi, handleSave, resetAll, undoCutout };
}
