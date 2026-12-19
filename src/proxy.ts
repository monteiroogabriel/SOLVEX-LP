import { NextResponse, type NextRequest } from "next/server";
import { isLocale, localeCookie, preferredLocale } from "@/lib/locale";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  if (url.pathname !== "/") {
    url.pathname = `/es${url.pathname}`;
    return NextResponse.redirect(url, 308);
  }

  const saved = request.cookies.get(localeCookie)?.value;
  const locale = isLocale(saved)
    ? saved
    : preferredLocale(request.headers.get("accept-language"));
  url.pathname = `/${locale}`;
  const response = NextResponse.redirect(url);
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  matcher: ["/", "/proyectos/:path*", "/informacion/:path*"],
};
