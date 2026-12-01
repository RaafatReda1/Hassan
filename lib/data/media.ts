import { supabase } from "@/lib/supabase/client";
import type { MediaAsset } from "@/types/cms";

export const DEFAULT_MEDIA: MediaAsset[] = [
  {
    id: 1,
    file_name: "hassan-el-farahat-hero.webp",
    storage_path: "home/hero.webp",
    file_type: "image",
    file_size: 142000,
    alt_text: "حسن الفرحات الجنيدي - الأمين العام لرئاسة الإمارة الجنيدية",
    created_at: "2026-11-20T12:00:00Z",
  },
  {
    id: 2,
    file_name: "clan-council-meeting.webp",
    storage_path: "clan/meeting.webp",
    file_type: "image",
    file_size: 285000,
    alt_text: "ديوان الأمانة العامة لرئاسة الإمارة بالبغدادية",
    created_at: "2026-11-21T15:30:00Z",
  },
  {
    id: 3,
    file_name: "emara-crest-emblem.png",
    storage_path: "branding/crest.png",
    file_type: "image",
    file_size: 98000,
    alt_text: "شعار رئاسة الإمارة الجنيدية في العراق",
    created_at: "2026-11-22T09:15:00Z",
  },
];

export async function fetchMediaAssets(): Promise<MediaAsset[]> {
  try {
    const { data, error } = await supabase
      .from("media_assets")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data && data.length > 0) return data as MediaAsset[];
  } catch {}
  return DEFAULT_MEDIA;
}
