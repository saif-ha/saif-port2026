import { NextRequest, NextResponse } from "next/server";
export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const dev = process.env.NODE_ENV === "development";
  // R3F / Framer Motion need style attributes. Scripts are nonce-bound.
  const csp = `default-src 'self'; script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' https://vitals.vercel-insights.com${dev ? " ws: wss:" : ""}; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none';${dev ? "" : " upgrade-insecure-requests;"}`;
  const h = new Headers(request.headers);
  h.set("x-nonce", nonce);
  h.set("Content-Security-Policy", csp);
  h.set(
    "x-language",
    request.nextUrl.pathname === "/ar" ||
      request.nextUrl.searchParams.get("lang") === "ar"
      ? "ar"
      : request.nextUrl.pathname === "/fr" ||
          request.nextUrl.searchParams.get("lang") === "fr"
        ? "fr"
        : "en",
  );
  const response = NextResponse.next({ request: { headers: h } });
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
export const config = { matcher: ["/", "/fr", "/ar", "/projects/:path*"] };
