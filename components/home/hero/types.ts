import type { Profile } from "@/types/profile";
import type { HeroConfig } from "@/types/hero-config";

export interface HeroProps {
  profile: Profile;
  heroConfig?: HeroConfig;
}
