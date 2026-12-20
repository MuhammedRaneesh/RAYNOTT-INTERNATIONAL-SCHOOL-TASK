import { NextResponse, type NextRequest } from "next/server";
import {
  BETTER_AUTH_COOKIE_NAMES,
  getCornerRoleForPath,
  getRequiredRoleForPath,
  isUserRole,
  LOGIN_PATH,
  ROLE_REDIRECT_PATHS,
} from "@/lib/auth-config";
import type { UserRole } from "@/types/auth.types";

const RAW_API_URL =
  process.env.API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:5000";

const API_BASE_URL = RAW_API_URL.replace(/\/+$/, "").replace(/\/api$/, "");

function hasSessionCookie(request: NextRequest): boolean {
  return BETTER_AUTH_COOKIE_NAMES.some((name) =>
    Boolean(request.cookies.get(name)?.value)
  );
}

async function getSessionRole(request: NextRequest): Promise<UserRole | null> {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return null;

  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/get-session`, {
      method: "GET",
      headers: {
        cookie: cookieHeader,
      },
      cache: "no-store",
    });

    if (!response.ok) return null;

    const data = (await response.json()) as {
      user?: { role?: unknown };
    } | null;

    const role = data?.user?.role;
    return isUserRole(role) ? role : null;
  } catch {
    return null;
  }
}

function redirectToLogin(request: NextRequest, role: UserRole): NextResponse {
  const loginUrl = new URL(LOGIN_PATH, request.url);
  loginUrl.searchParams.set("role", role);
  return NextResponse.redirect(loginUrl);
}

export async function proxy(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl;
  const isLoginRoute = pathname === LOGIN_PATH;
  const cornerRole = getCornerRoleForPath(pathname);
  const requiredRole = cornerRole ?? getRequiredRoleForPath(pathname);

  if (!isLoginRoute && !requiredRole) {
    return NextResponse.next();
  }

  const hasCookie = hasSessionCookie(request);

  if (!hasCookie) {
    if (requiredRole) {
      return redirectToLogin(request, requiredRole);
    }
    return NextResponse.next();
  }

  const role = await getSessionRole(request);

  if (!role) {
    if (requiredRole) {
      const response = redirectToLogin(request, requiredRole);
      for (const name of BETTER_AUTH_COOKIE_NAMES) {
        response.cookies.delete(name);
      }
      return response;
    }
    return NextResponse.next();
  }

  if (isLoginRoute || cornerRole) {
    return NextResponse.redirect(new URL(ROLE_REDIRECT_PATHS[role], request.url));
  }

  if (requiredRole && role !== requiredRole) {
    return NextResponse.redirect(new URL(ROLE_REDIRECT_PATHS[role], request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/parent-corner/:path*",
    "/student-corner/:path*",
    "/pay-fees/:path*",
    "/dashboard/:path*",
  ],
};
