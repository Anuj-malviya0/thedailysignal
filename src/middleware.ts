import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const appPassword = process.env.APP_PASSWORD;

  // If no APP_PASSWORD is set, access is unrestricted
  if (!appPassword || appPassword.trim() === "") {
    return NextResponse.next();
  }

  const { pathname } = req.nextUrl;

  // Allow static files, Next.js internal files, favicon, login page, and API routes (for webhooks/crons)
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/login" ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // Check auth cookie
  const authCookie = req.cookies.get("ds_auth");
  if (authCookie?.value === appPassword) {
    return NextResponse.next();
  }

  // Redirect unauthenticated requests to login page
  const loginUrl = new URL("/login", req.url);
  loginUrl.searchParams.set("from", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
