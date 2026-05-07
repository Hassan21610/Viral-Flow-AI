import { NextRequest, NextResponse } from "next/server";

const CLERK_COOKIE_PREFIXES = [
  "__session",
  "__client_uat",
  "__refresh",
  "__clerk",
  "__clerk_db_jwt",
];

function shouldClearCookie(name: string) {
  return CLERK_COOKIE_PREFIXES.some((prefix) => name.startsWith(prefix));
}

function expireCookie(response: NextResponse, name: string, domain?: string) {
  response.cookies.set({
    name,
    value: "",
    path: "/",
    maxAge: 0,
    expires: new Date(0),
    ...(domain ? { domain } : {}),
  });
}

export function GET(request: NextRequest) {
  const redirectUrl = new URL("/sign-in", request.url);
  redirectUrl.searchParams.set("fresh", "1");

  const response = NextResponse.redirect(redirectUrl);
  const cookieNames = new Set<string>();

  for (const cookie of request.cookies.getAll()) {
    if (shouldClearCookie(cookie.name)) {
      cookieNames.add(cookie.name);
    }
  }

  for (const prefix of CLERK_COOKIE_PREFIXES) {
    cookieNames.add(prefix);
  }

  for (const name of cookieNames) {
    expireCookie(response, name);
    expireCookie(response, name, "localhost");
    expireCookie(response, name, "127.0.0.1");
  }

  response.headers.set("Cache-Control", "no-store");

  return response;
}
