import { getProfile } from "@/lib/data/profile";
import { getHeroConfig } from "@/lib/data/hero-config";
import { DashboardOverview } from "@/components/admin/dashboard/DashboardOverview";
import { HeroEditor } from "@/components/admin/hero-editor/HeroEditor";

export const instant = false;

export default async function AdminPage() {
  const profile = await getProfile();
  const heroConfig = await getHeroConfig(profile);

  return (
    <div className="space-y-6">
      <DashboardOverview />
      <HeroEditor initialConfig={heroConfig} />
    </div>
  );
}
