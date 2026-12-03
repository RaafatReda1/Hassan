export type BgAiQuality = "isnet_fp16" | "isnet_quint8";

export interface BgAiProgress {
  label: string;
  percent: number;
}

export async function removeBgWithAI(
  imageSrc: string,
  model: BgAiQuality = "isnet_fp16",
  onProgress?: (p: BgAiProgress) => void
): Promise<string> {
  onProgress?.({ label: "جاري تجهيز محرك الذكاء الاصطناعي...", percent: 8 });
  const { removeBackground } = await import("@imgly/background-removal");
  console.info(`[BgAI] Running neural segmentation (${model})...`);

  const blob = await removeBackground(imageSrc, {
    model,
    output: { format: "image/png", quality: 0.95 },
    progress: (key, current, total) => {
      const pct = total > 0 ? Math.min(98, Math.round((current / total) * 100)) : 50;
      const isFetch = key.startsWith("fetch:");
      onProgress?.({
        label: isFetch ? `جاري تحميل نموذج الذكاء الاصطناعي (أول مرة فقط)... ${pct}%` : `جاري عزل الشخصية بدقة الاستوديو... ${pct}%`,
        percent: pct,
      });
    },
  });

  onProgress?.({ label: "تمت إزالة الخلفية بدقة احترافية!", percent: 100 });
  console.info(`[BgAI] Cutout ready (${(blob.size / 1024).toFixed(0)}KB PNG)`);
  return URL.createObjectURL(blob);
}
