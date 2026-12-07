// Creates (or updates) an admin user in Supabase and gives it the admin role.
// Usage: npm run db:create-admin -- email password "Full Name"
// Defaults: admin@freetechcourses.com / admin123 / Admin
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}
const [email = "admin@freetechcourses.com", password = "admin123", name = "Admin"] = process.argv.slice(2);
const sb = createClient(url, key, { auth: { persistSession: false } });

let { data, error } = await sb.auth.admin.createUser({
  email, password, email_confirm: true, user_metadata: { full_name: name },
});
let id = data?.user?.id;
if (error) {
  if (!/already|registered|exists/i.test(error.message)) { console.error("✗ create user:", error.message); process.exit(1); }
  const list = await sb.auth.admin.listUsers({ perPage: 1000 });
  const u = list.data?.users?.find((x) => x.email?.toLowerCase() === email.toLowerCase());
  if (!u) { console.error("✗ user exists but was not found"); process.exit(1); }
  id = u.id;
  const up = await sb.auth.admin.updateUserById(id, { password, email_confirm: true });
  if (up.error) { console.error("✗ update password:", up.error.message); process.exit(1); }
}
const { error: pe } = await sb.from("profiles").upsert({ id, email, full_name: name, role: "admin" }, { onConflict: "id" });
if (pe) { console.error("✗ profiles (did you run supabase/schema.sql?):", pe.message); process.exit(1); }
console.log(`✓ Admin ready: ${email}  — sign in at /admin/login`);
