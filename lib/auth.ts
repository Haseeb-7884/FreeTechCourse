import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "./supabase/env";
import { createClient } from "./supabase/server";

export type AdminUser = { email: string; name: string; role: string; devMode: boolean };

/** Returns the signed-in admin/editor, or redirects to the login screen. */
export async function requireAdmin(): Promise<AdminUser> {
  if (!isSupabaseConfigured) {
    return { email: "dev@localhost", name: "Local developer", role: "admin", devMode: true };
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: profile } = await supabase.from("profiles").select("full_name, role").eq("id", user.id).maybeSingle();
  if (!profile || !["admin", "editor"].includes(profile.role)) {
    await supabase.auth.signOut();
    redirect("/admin/login?error=forbidden");
  }
  return {
    email: user.email ?? "",
    name: profile.full_name || (user.email ?? "Admin").split("@")[0],
    role: profile.role,
    devMode: false,
  };
}
