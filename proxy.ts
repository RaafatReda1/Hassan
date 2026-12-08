import { NextResponse, type NextRequest } from "next/server";
import { SITE_PAUSED } from "@/lib/config/pause";

export function proxy(request: NextRequest) {
  if (!SITE_PAUSED || request.nextUrl.pathname === "/") return NextResponse.next();
  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|api/|favicon|icon-|og-|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|google.*\\.html|.*\\.(?:png|jpg|jpeg|webp|svg|ico|css|js)$).*)",
  ],
};
