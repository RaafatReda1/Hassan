export type UploadStage = "idle" | "compressing" | "uploading" | "slow" | "saving" | "done" | "error";

export interface UploadFeedback {
  stage: UploadStage;
  detail?: string;
  suggestion?: string;
  durationMs?: number;
}

export function diagnoseUploadError(msg: string): { detail: string; suggestion: string } {
  const m = msg.toLowerCase();
  if (m.includes("timeout") || m.includes("fetch") || m.includes("network")) {
    return {
      detail: "تأخر أو انقطع الاتصال بالخادم أثناء الرفع",
      suggestion: "تحقق من استقرار الواي فاي، أو اختر صورة من مكتبة الصور ثم أعد المحاولة.",
    };
  }
  if (m.includes("policy") || m.includes("security") || m.includes("403")) {
    return {
      detail: "تم رفض الرفع بسبب الصلاحيات (RLS)",
      suggestion: "تأكد من تسجيل الدخول بحساب المشرف وأعد تحميل الصفحة.",
    };
  }
  if (m.includes("bucket")) {
    return {
      detail: "حاوية الصور website-media غير متاحة",
      suggestion: "تأكد من إنشاء Bucket باسم website-media وتفعيل صلاحياتها في Supabase.",
    };
  }
  return { detail: `تعذر الرفع: ${msg}`, suggestion: "تحقق من الإنترنت وأعد المحاولة مرة أخرى." };
}
