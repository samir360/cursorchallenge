import { createClient } from "@/lib/supabase/server";
import { getUserProfile } from "@/lib/get-user-profile";
import { Navbar } from "@/components/domain/Navbar";
import { DashboardMap } from "./dashboard-map";
import type { Category, PlaceWithCategory, SafetyZone } from "@/lib/types";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { user } = await getUserProfile();

  const [categoriesRes, placesRes, zonesRes] = await Promise.all([
    supabase.from("categories").select("*").order("name"),
    supabase
      .from("places")
      .select("*, categories(*)")
      .order("avg_rating", { ascending: false }),
    supabase.from("safety_zones").select("*"),
  ]);

  return (
    <div className="flex h-screen flex-col">
      <Navbar user={user} />
      <main className="flex-1 pt-14">
        <DashboardMap
          categories={(categoriesRes.data ?? []) as Category[]}
          places={(placesRes.data ?? []) as unknown as PlaceWithCategory[]}
          zones={(zonesRes.data ?? []) as unknown as SafetyZone[]}
        />
      </main>
    </div>
  );
}
