import { supabase } from "@/lib/supabase/client";
import { compressImageFile } from "@/lib/utils/compress-image";
import { diagnoseUploadError, type UploadFeedback } from "@/lib/utils/upload-diagnosis";
import type { MediaAsset } from "@/types/cms";

export type { UploadFeedback, UploadStage } from "@/lib/utils/upload-diagnosis";

export function getMediaUrl(storagePath: string): string {
  if (storagePath.startsWith("http://") || storagePath.startsWith("https://")) return storagePath;
  return supabase.storage.from("website-media").getPublicUrl(storagePath).data?.publicUrl || storagePath;
}

export async function uploadMediaFile(file: File, onProgress?: (f: UploadFeedback) => void): Promise<MediaAsset | null> {
  const started = performance.now();
  if (typeof navigator !== "undefined" && !navigator.onLine) { onProgress?.({ stage: "error", detail: "لا يوجد اتصال بالإنترنت", suggestion: "تأكد من اتصال الواي فاي ثم أعد المحاولة." }); return null; }
  if (file.size > 10 * 1024 * 1024) { onProgress?.({ stage: "error", detail: "حجم الصورة يتجاوز 10 ميجابايت", suggestion: "صغّر حجم الصورة أو اختر صورة أخرى أخف." }); return null; }
  onProgress?.({ stage: "compressing", detail: `جاري ضغط وتحسين الصورة (${(file.size / 1024).toFixed(0)} KB)...` });
  const ready = await compressImageFile(file);
  const ext = ready.name.split(".").pop() || "webp";
  const storagePath = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
  console.info(`[MediaUpload] Uploading ${storagePath} (${(ready.size / 1024).toFixed(0)}KB)`);
  onProgress?.({ stage: "uploading", detail: `جاري الرفع إلى الخادم (${(ready.size / 1024).toFixed(0)} KB)...` });
  const slowTimer = setTimeout(() => onProgress?.({ stage: "slow", detail: "الواي فاي بطيء حالياً — ما زال الرفع جارياً...", suggestion: "يرجى الانتظار قليلاً أو التحقق من قوة إشارة الواي فاي." }), 6000);
  try {
    const uploadTask = supabase.storage.from("website-media").upload(storagePath, ready, { contentType: ready.type, upsert: false });
    const timeoutTask = new Promise<never>((_, rej) => setTimeout(() => rej(new Error("Upload timeout")), 25000));
    const { error: uploadErr } = await Promise.race([uploadTask, timeoutTask]);
    clearTimeout(slowTimer);
    if (uploadErr) { console.error("[MediaUpload] Storage error:", uploadErr); onProgress?.({ stage: "error", ...diagnoseUploadError(uploadErr.message) }); return null; }
    onProgress?.({ stage: "saving", detail: "جاري تسجيل الصورة في مكتبة الموقع..." });
    const meta = { file_name: ready.name, storage_path: storagePath, file_type: "image", mime_type: ready.type, file_size: ready.size, alt_text: ready.name.replace(/\.[^/.]+$/, ""), is_public: true };
    const { data } = await supabase.from("media_assets").insert(meta).select().single();
    const ms = Math.round(performance.now() - started);
    console.info(`[MediaUpload] Done in ${(ms / 1000).toFixed(1)}s`);
    onProgress?.({ stage: "done", detail: `تم الرفع بنجاح خلال ${(ms / 1000).toFixed(1)} ثانية`, durationMs: ms });
    return (data as MediaAsset) || ({ id: Date.now(), ...meta } as MediaAsset);
  } catch (err) {
    clearTimeout(slowTimer);
    const msg = err instanceof Error ? err.message : "Network error";
    console.error("[MediaUpload] Error:", msg);
    onProgress?.({ stage: "error", ...diagnoseUploadError(msg) });
    return null;
  }
}

export async function deleteMediaAsset(id: number, storagePath: string) {
  await supabase.storage.from("website-media").remove([storagePath]);
  return supabase.from("media_assets").delete().eq("id", id);
}
