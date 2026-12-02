import { renderPillarIcon } from "./pillar-icons";
import type { PillarItem } from "./types";

export interface PillarData {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  badge: string;
  iconKey?: string;
}

export const DEFAULT_PILLARS_DATA: PillarData[] = [
  {
    number: "01",
    title: "رئاسة الإمارة الجنيدية",
    subtitle: "الأمانة العامة • ديوان الإمارة",
    description: "قيادة شؤون العشيرة، تعزيز التآخي والسلم المجتمعي، والتنسيق لأبناء الإمارة في عموم العراق.",
    href: "/clan",
    badge: "المقام العشائري",
    iconKey: "crest",
  },
  {
    number: "02",
    title: "ديوان الأمانة العامة",
    subtitle: "العراق - البغدادية",
    description: "استقبال الوفود، متابعة المبادرات الاجتماعية، وبناء جسور التعاون بين أطياف المجتمع العراقي.",
    href: "/profile",
    badge: "الشؤون المجتمعية",
    iconKey: "landmark",
  },
];

export const homePillars: PillarItem[] = DEFAULT_PILLARS_DATA.map((p) => ({
  ...p,
  icon: renderPillarIcon(p.iconKey, "h-6 w-6"),
}));
