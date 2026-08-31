import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  let token: string | undefined;
  let role: string | undefined;

  try {
    token = request.cookies.get("ybz_token")?.value;
    role = request.cookies.get("ybz_role")?.value;
  } catch (_) {
    // Cookie read fail — treat as unauthenticated
    token = undefined;
    role = undefined;
  }

  // 1. Admin Guard: /admin/* (except /admin/login) requires admin role
  if (pathname.startsWith("/admin") && !pathname.startsWith("/admin/login")) {
    if (!token || role !== "admin") {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("redirect", pathname);
      return NextResponse.redirect(url);
    }
  }

  // 2. Seller Guard: /seller/* (except /seller/login and /seller/register)
  if (
    pathname.startsWith("/seller") &&
    !pathname.startsWith("/seller/login") &&
    !pathname.startsWith("/seller/register")
  ) {
    if (!token || (role !== "seller" && role !== "admin")) {
      const url = request.nextUrl.clone();
      url.pathname = "/seller/login";
      url.searchParams.set("redirect", pathname);
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/seller/:path*"],
};
