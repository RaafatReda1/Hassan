import { supabase } from "@/lib/supabase/client";
import type { MediaAsset } from "@/types/cms";

export function getMediaUrl(storagePath: string): string {
  if (storagePath.startsWith("http://") || storagePath.startsWith("https://")) {
    return storagePath;
  }
  const { data } = supabase.storage.from("website-media").getPublicUrl(storagePath);
  return data?.publicUrl || storagePath;
}

export async function uploadMediaFile(file: File): Promise<MediaAsset | null> {
  try {
    const ext = file.name.split(".").pop();
    const cleanName = `${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${ext}`;
    const storagePath = `uploads/${cleanName}`;
    const { error: uploadErr } = await supabase.storage.from("website-media").upload(storagePath, file);
    if (uploadErr) console.warn("Storage upload warn:", uploadErr);

    const assetData = {
      file_name: file.name,
      storage_path: storagePath,
      file_type: file.type.startsWith("image/") ? "image" : "file",
      mime_type: file.type,
      file_size: file.size,
      alt_text: file.name.replace(/\.[^/.]+$/, ""),
      is_public: true,
    };

    const { data, error } = await supabase.from("media_assets").insert(assetData).select().single();
    if (!error && data) return data as MediaAsset;
    return { id: Date.now(), ...assetData } as MediaAsset;
  } catch (err) {
    console.error("Upload error:", err);
    return null;
  }
}

export async function deleteMediaAsset(id: number, storagePath: string) {
  try {
    await supabase.storage.from("website-media").remove([storagePath]);
    return await supabase.from("media_assets").delete().eq("id", id);
  } catch (err) {
    return { error: err };
  }
}
