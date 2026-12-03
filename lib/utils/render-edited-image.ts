export interface ImageEditState {
  maxSize: number;
  aspect: "original" | "1:1" | "16:9" | "3:4";
  brightness: number;
  contrast: number;
  saturate: number;
  blur: number;
  rotate: number;
  flipX: boolean;
}

export const DEFAULT_IMAGE_EDIT: ImageEditState = {
  maxSize: 900, aspect: "original", brightness: 100, contrast: 100, saturate: 100, blur: 0, rotate: 0, flipX: false,
};

export function drawEditedImage(canvas: HTMLCanvasElement, img: HTMLImageElement, st: ImageEditState) {
  const sw = img.naturalWidth || 800, sh = img.naturalHeight || 600;
  const swapped = st.rotate % 180 !== 0;
  const baseW = swapped ? sh : sw, baseH = swapped ? sw : sh;
  const ratio = st.aspect === "1:1" ? 1 : st.aspect === "16:9" ? 16 / 9 : st.aspect === "3:4" ? 3 / 4 : baseW / baseH;
  const outW = ratio >= 1 ? st.maxSize : Math.round(st.maxSize * ratio);
  const outH = ratio >= 1 ? Math.round(st.maxSize / ratio) : st.maxSize;
  canvas.width = outW; canvas.height = outH;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, outW, outH);
  ctx.save();
  ctx.filter = `brightness(${st.brightness}%) contrast(${st.contrast}%) saturate(${st.saturate}%) blur(${st.blur}px)`;
  ctx.translate(outW / 2, outH / 2);
  ctx.rotate((st.rotate * Math.PI) / 180);
  if (st.flipX) ctx.scale(-1, 1);
  const fit = Math.max(outW / baseW, outH / baseH);
  const dw = sw * fit, dh = sh * fit;
  ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
  ctx.restore();
}

export async function exportCanvasAsFile(canvas: HTMLCanvasElement, transparent: boolean): Promise<File | null> {
  const mime = transparent ? "image/png" : "image/webp";
  const ext = transparent ? "png" : "webp";
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, mime, 0.92));
  return blob ? new File([blob], `edited-${Date.now()}.${ext}`, { type: mime }) : null;
}
