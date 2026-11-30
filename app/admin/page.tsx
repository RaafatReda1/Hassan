import { getProfile } from "@/lib/data/profile";
import { DashboardOverview } from "@/components/admin/dashboard/DashboardOverview";
import { HeroEditor } from "@/components/admin/hero-editor/HeroEditor";

export const instant = false;

export default async function AdminPage() {
  const profile = await getProfile();

  return (
    <div className="space-y-8">
      <DashboardOverview />
      <HeroEditor initialProfile={profile} />
    </div>
  );
}
