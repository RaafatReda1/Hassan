import {
  Briefcase, Calendar, Compass, Feather, FileText, Flag,
  Gavel, GraduationCap, Heart, Home, Key, MapPin,
  Megaphone, MessageSquare, Mic, Newspaper, Phone, ScrollText, Sparkles, Trophy,
} from "lucide-react";

export const EXTRA_PILLAR_ICONS = [
  { key: "flag", label: "الراية", render: (c: string) => <Flag className={c} /> },
  { key: "scroll", label: "الوثائق", render: (c: string) => <ScrollText className={c} /> },
  { key: "feather", label: "الخطابة", render: (c: string) => <Feather className={c} /> },
  { key: "gavel", label: "القضاء", render: (c: string) => <Gavel className={c} /> },
  { key: "trophy", label: "الإنجاز", render: (c: string) => <Trophy className={c} /> },
  { key: "grad", label: "التعليم", render: (c: string) => <GraduationCap className={c} /> },
  { key: "heart", label: "الإنسانية", render: (c: string) => <Heart className={c} /> },
  { key: "home", label: "المضيف", render: (c: string) => <Home className={c} /> },
  { key: "mappin", label: "المنطقة", render: (c: string) => <MapPin className={c} /> },
  { key: "compass", label: "التوجيه", render: (c: string) => <Compass className={c} /> },
  { key: "briefcase", label: "الأعمال", render: (c: string) => <Briefcase className={c} /> },
  { key: "calendar", label: "المناسبات", render: (c: string) => <Calendar className={c} /> },
  { key: "megaphone", label: "الإعلام", render: (c: string) => <Megaphone className={c} /> },
  { key: "mic", label: "البيانات", render: (c: string) => <Mic className={c} /> },
  { key: "newspaper", label: "الأخبار", render: (c: string) => <Newspaper className={c} /> },
  { key: "file", label: "التقارير", render: (c: string) => <FileText className={c} /> },
  { key: "message", label: "الحوار", render: (c: string) => <MessageSquare className={c} /> },
  { key: "phone", label: "التواصل", render: (c: string) => <Phone className={c} /> },
  { key: "key", label: "الأمانة", render: (c: string) => <Key className={c} /> },
  { key: "sparkles", label: "المبادرات", render: (c: string) => <Sparkles className={c} /> },
] as const;
