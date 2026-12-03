import {
  Crown, Landmark, Users, Scale, Award, BookOpen,
  Globe, HeartHandshake, Building2, Star, ShieldCheck,
} from "lucide-react";
import { CrestIcon } from "@/components/ui/icons/CrestIcon";
import { EXTRA_PILLAR_ICONS } from "./pillar-icons-extra";

const CORE_ICONS = [
  { key: "crest", label: "الدرع", render: (c: string) => <CrestIcon className={c} /> },
  { key: "crown", label: "القيادة", render: (c: string) => <Crown className={c} /> },
  { key: "landmark", label: "الديوان", render: (c: string) => <Landmark className={c} /> },
  { key: "handshake", label: "التآخي", render: (c: string) => <HeartHandshake className={c} /> },
  { key: "users", label: "العشيرة", render: (c: string) => <Users className={c} /> },
  { key: "scale", label: "العدل", render: (c: string) => <Scale className={c} /> },
  { key: "award", label: "الوسام", render: (c: string) => <Award className={c} /> },
  { key: "book", label: "التراث", render: (c: string) => <BookOpen className={c} /> },
  { key: "globe", label: "العراق", render: (c: string) => <Globe className={c} /> },
  { key: "building", label: "المقر", render: (c: string) => <Building2 className={c} /> },
  { key: "shield", label: "الرعاية", render: (c: string) => <ShieldCheck className={c} /> },
  { key: "star", label: "التميّز", render: (c: string) => <Star className={c} /> },
] as const;

export const PILLAR_ICONS = [...CORE_ICONS, ...EXTRA_PILLAR_ICONS];

export function renderPillarIcon(key?: string, className = "h-6 w-6") {
  const found = PILLAR_ICONS.find((i) => i.key === key) || PILLAR_ICONS[0];
  return found.render(className);
}
