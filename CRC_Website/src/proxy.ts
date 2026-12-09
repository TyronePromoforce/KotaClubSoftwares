import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/server/session-cookie";

// A quick first gate: anyone without a session cookie goes to the login page.
// The real check (signature, expiry, active admin) is verifySession() in every admin page and action.
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/admin/login") return NextResponse.next();
  if (!request.cookies.has(SESSION_COOKIE)) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
