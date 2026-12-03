const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://hassan-aljunaidy.vercel.app")
).replace(/\/$/, "");

export const siteConfig = {
  name: "حسن الفرحات الجنيدي",
  englishName: "Hassan Farahat Eljunaidy",
  alternateNames: [
    "الشيخ حسن الفرحات الجنيدي", "حسن فرحات الجنيدي", "حسن الفرحات الجنيدي البغدادية",
    "Hassan Farahat Eljunaidy", "Hassan Al-Farahat Al-Junaidi",
  ],
  clanName: "رئاسة الإمارة الجنيدية في العراق",
  titleTemplate: "%s | حسن الفرحات الجنيدي",
  defaultTitle: "حسن الفرحات الجنيدي | الأمين العام لرئاسة الإمارة الجنيدية في العراق",
  description:
    "الموقع الرسمي للشيخ حسن الفرحات الجنيدي، الأمين العام لرئاسة الإمارة الجنيدية في العراق (البغدادية - الأنبار). السيرة الذاتية والمسيرة القيادية، ديوان رئاسة الإمارة، والبيانات والأخبار الرسمية.",
  keywords: [
    "حسن الفرحات الجنيدي", "الشيخ حسن الفرحات الجنيدي", "الأمين العام لرئاسة الإمارة الجنيدية",
    "رئاسة الإمارة الجنيدية في العراق", "الإمارة الجنيدية", "عشيرة الجنيديين العراق",
    "البغدادية الأنبار", "ديوان الإمارة الجنيدية", "Hassan Farahat Eljunaidy", "Hassan Al-Junaidi Iraq",
  ],
  url: baseUrl,
  defaultOgImage: "/og-main.jpg",
  squareIcon: "/icon-512.png",
  favicon: "/icon-192.png",
  locale: "ar_IQ",
  author: {
    name: "حسن الفرحات الجنيدي",
    role: "الأمين العام لقبائل السادة الجنيدية الهاشمية في العالم",
    location: "العراق - الأنبار - قضاء البغدادية",
    birthYear: 1991,
    url: baseUrl,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "AK9X3OtnoPavdduy23nzgqSvfcj_TtS2Rbs-lwHr_2E",
  },
};

export function toAbsoluteUrl(path?: string): string {
  if (!path) return `${baseUrl}${siteConfig.defaultOgImage}`;
  return path.startsWith("http") ? path : `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
