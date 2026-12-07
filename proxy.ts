import { NextResponse, type NextRequest } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { updateSession } from "@/lib/supabase/session";

/**
 * Guards everything under /admin.
 * - Not signed in  -> redirected to /admin/login
 * - Signed in      -> allowed through (the admin layout then checks the user has the admin role)
 * - Supabase env not set: open in development (so you can work), switched off in production.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!isSupabaseConfigured) {
    if (process.env.NODE_ENV !== "production") return NextResponse.next();
    return new NextResponse("Admin is disabled: Supabase is not configured on the server.", { status: 503 });
  }

  const { response, user } = await updateSession(request);
  const isLogin = pathname === "/admin/login";

  if (!user && !isLogin) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    if (pathname !== "/admin") url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }
  if (user && isLogin) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    url.search = "";
    return NextResponse.redirect(url);
  }
  return response;
}

export const config = { matcher: ["/admin/:path*"] };
