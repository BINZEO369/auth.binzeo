import { NextResponse, type NextRequest } from "next/server";
import { getDirectoryPage } from "@/lib/public-route-catalog";

const PROTECTED = ["/account", "/dashboard"];
const AUTH_ONLY = ["/signin", "/signup"];
const STATIC_PUBLIC_FILES = new Set([
  "/email-logo-white.png",
  "/favicon.ico",
  "/favicon.png",
  "/file.svg",
  "/globe.svg",
  "/home-interactions.js",
  "/icons/building.svg",
  "/icons/check.svg",
  "/icons/device.svg",
  "/icons/edit.svg",
  "/icons/email.svg",
  "/icons/grid.svg",
  "/icons/history.svg",
  "/icons/home.svg",
  "/icons/id-card.svg",
  "/icons/link.svg",
  "/icons/location.svg",
  "/icons/lock.svg",
  "/icons/logout.svg",
  "/icons/menu.svg",
  "/icons/message.svg",
  "/icons/mobile.svg",
  "/icons/phone.svg",
  "/icons/plus.svg",
  "/icons/shield.svg",
  "/icons/trash.svg",
  "/icons/user.svg",
  "/icon.svg",
  "/images/16a91717984d7812f7b11194c0179f7d.jpg",
  "/images/37938d69e4b9f5c965c7382dccdee1dd.jpg",
  "/images/bcloudlogo.png",
  "/images/binzeoorglogo.png",
  "/images/connected-accounts-banner.jpg",
  "/images/connected-accounts-checkout.jpg",
  "/images/connected-accounts-order-confirm.jpg",
  "/images/connected-accounts-payment-confirm.jpg",
  "/images/connected-accounts-payment.jpg",
  "/images/hero-static.jpg",
  "/images/hiryenlogo.png",
  "/images/img10.jpg",
  "/images/img11.jpg",
  "/images/img12.jpg",
  "/images/img13.jpg",
  "/images/img14.jpg",
  "/images/img15.jpg",
  "/images/img17.jpg",
  "/images/img18.jpg",
  "/images/img19.jpg",
  "/images/img2.jpg",
  "/images/img20.jpg",
  "/images/img3.jpg",
  "/images/img3D.jpg",
  "/images/img3DD.jpg",
  "/images/img4.jpg",
  "/images/img6.jpg",
  "/images/img7.jpg",
  "/images/img8.jpg",
  "/images/img9.jpg",
  "/images/isyenlogo.png",
  "/images/jabiyenlogo.png",
  "/images/jayenwarelogo.png",
  "/images/phonecase1.jpg",
  "/images/phonecase2.jpg",
  "/images/phonecase3.jpg",
  "/images/phonecase3D.jpg",
  "/images/phonecase4.jpg",
  "/logo.svg",
  "/manifest.json",
  "/manus-routes.json",
  "/next.svg",
  "/robots.txt",
  "/security.txt",
  "/sitemap.xml",
  "/videos/vid1.mp4",
  "/videos/vid1D.mp4",
  "/videos/vid2.mp4",
  "/videos/vid3.mp4",
  "/videos/vid4.mp4",
  "/videos/vid5.mp4",
  "/videos/vid6.webm",
  "/videos/vid7.mp4",
  "/videos/vid8.mp4",
  "/window.svg",
]);
const EXISTING_APP_PATHS = new Set([
  "/",
  "/404",
  "/500",
  "/authorize",
  "/brands",
  "/dashboard",
  "/dashboard/addresses",
  "/dashboard/contacts",
  "/dashboard/devices",
  "/dashboard/profile",
  "/dashboard/security",
  "/dashboard/security/password",
  "/dashboard/sectors",
  "/ecosystem",
  "/forgot-password",
  "/guides",
  "/initiatives",
  "/login",
  "/payment",
  "/platforms",
  "/privacy",
  "/signin",
  "/signup",
  "/story",
  "/technology",
  "/terms",
  "/ventures",
]);
const API_TIMEOUT_MS = 5_000;

type ApiEnvelope = {
  success?: boolean;
  data?: { service?: string; status?: string; user?: { id?: string } | null };
};

function centralBase(): string | null {
  const value = process.env.CENTRAL_API_BASE_URL?.trim().replace(/\/+$/, "");
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

function unavailable() {
  return new NextResponse(
    "<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>BINZEO temporarily unavailable</title><body style=\"font:16px system-ui;max-width:640px;margin:15vh auto;padding:24px;color:#111\"><h1>BINZEO is temporarily unavailable</h1><p>The central service is not reachable. Please try again shortly.</p></body></html>",
    {
      status: 503,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "Retry-After": "15",
      },
    },
  );
}

async function centralGet(base: string, path: string, cookie?: string): Promise<Response> {
  const headers = new Headers({ Accept: "application/json" });
  if (cookie) headers.set("cookie", cookie);
  return fetch(new URL(path, `${base}/`), {
    method: "GET",
    headers,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(API_TIMEOUT_MS),
  });
}

function forwardCookies(upstream: Response, downstream: NextResponse) {
  const headers = upstream.headers as Headers & { getSetCookie?: () => string[] };
  const cookies = headers.getSetCookie?.() ?? (upstream.headers.get("set-cookie") ? [upstream.headers.get("set-cookie")!] : []);
  for (const cookie of cookies) downstream.headers.append("set-cookie", cookie);
}

function isKnownAppRoute(pathname: string): boolean {
  if (EXISTING_APP_PATHS.has(pathname) || /^\/u\/[^/]+$/.test(pathname)) return true;
  const normalizedPath = pathname === "/" ? pathname : pathname.replace(/\/$/, "");
  const segments = normalizedPath === "/" ? [] : normalizedPath.slice(1).split("/");
  return getDirectoryPage(segments) !== null;
}

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // Exact existing public files bypass page-route checks and central health calls.
  if (STATIC_PUBLIC_FILES.has(pathname)) return NextResponse.next();

  const isApiRequest = pathname === "/api" || pathname.startsWith("/api/");

  if (isApiRequest) {
    const origin = req.headers.get("origin");
    const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
    if (
      ["POST", "PUT", "PATCH", "DELETE"].includes(req.method) &&
      origin &&
      origin !== req.nextUrl.origin &&
      origin !== configuredOrigin
    ) {
      return NextResponse.json(
        { success: false, error: { message: "Cross-origin request rejected.", code: "CSRF_ORIGIN_REJECTED" } },
        { status: 403, headers: { "Cache-Control": "no-store" } },
      );
    }
    // API execution and rate limiting are owned exclusively by the Central API rewrite.
    return NextResponse.next();
  }

  if (!isKnownAppRoute(pathname)) {
    return NextResponse.rewrite(new URL("/404", req.url));
  }

  const base = centralBase();
  if (!base) return unavailable();

  let health: Response;
  try {
    health = await centralGet(base, "/v1/health");
    const healthPayload = await health.json() as ApiEnvelope;
    if (
      !health.ok ||
      healthPayload.success !== true ||
      healthPayload.data?.service !== "api.binzeo" ||
      healthPayload.data.status !== "ok"
    ) return unavailable();
  } catch {
    return unavailable();
  }

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-pathname", pathname);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  const protectedPath = PROTECTED.some((path) => pathname.startsWith(path));
  const authOnlyPath = AUTH_ONLY.some((path) => pathname.startsWith(path));

  if (protectedPath || authOnlyPath) {
    let session: Response;
    try {
      session = await centralGet(base, "/v1/auth/session", req.headers.get("cookie") ?? undefined);
      forwardCookies(session, response);
    } catch {
      return unavailable();
    }

    let authenticated = false;
    if (session.ok) {
      try {
        const payload = await session.json() as ApiEnvelope;
        authenticated = payload.success === true && Boolean(payload.data?.user?.id);
      } catch {
        return unavailable();
      }
    } else if (session.status !== 401 && session.status !== 403) {
      return unavailable();
    }

    if (!authenticated && protectedPath) {
      const url = req.nextUrl.clone();
      url.pathname = "/signin";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }

    const googleSetup = pathname === "/signup" && req.nextUrl.searchParams.get("google_setup") === "1";
    const oauthClientHandoff = pathname === "/signin" && req.nextUrl.searchParams.has("client_id");
    if (authenticated && authOnlyPath && !googleSetup && !oauthClientHandoff) {
      const url = req.nextUrl.clone();
      url.pathname = "/account";
      return NextResponse.redirect(url);
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/).*)"],
};
