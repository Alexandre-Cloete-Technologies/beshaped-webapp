import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const session = request.cookies.get("session")?.value;
  const isAuthPage = ["/login", "/signup"].includes(request.nextUrl.pathname);

  if (!session) {
    if (isAuthPage) {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // A page found the cookie expired or revoked (requireAuth): drop it and show the login page, instead of
  // bouncing between /login and /dashboard.
  if (
    request.nextUrl.pathname.startsWith("/login") &&
    request.nextUrl.searchParams.get("session") === "expired"
  ) {
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("session");
    return response;
  }

  // 2. Signed-in members don't need the login or sign-up page
  if (isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

// 3. Define which routes this middleware should run on
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/profile/:path*",
    "/login",
    "/signup",
    "/exercises/:path*",
    "/programs/:path*"
  ],
};
