import { next } from "@vercel/edge";
import { jwtVerify } from "jose";

const COOKIE_NAME = "tenex_session";

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET || "fallback-secret-change-me";
  return new TextEncoder().encode(secret);
}

function parseCookies(cookieHeader: string): Record<string, string> {
  const cookies: Record<string, string> = {};
  for (const part of cookieHeader.split(";")) {
    const [key, ...rest] = part.split("=");
    if (key) cookies[key.trim()] = rest.join("=").trim();
  }
  return cookies;
}

export default async function middleware(req: Request) {
  const url = new URL(req.url);

  // Allow login page, auth API routes, and public FAQ page
  if (
    url.pathname === "/login" ||
    url.pathname === "/login.html" ||
    url.pathname.startsWith("/api/auth") ||
    url.pathname.startsWith("/api/tasks") ||
    url.pathname.startsWith("/api/tenos") ||
    url.pathname === "/faq" ||
    url.pathname === "/faq.html" ||
    url.pathname.startsWith("/faq") ||
    url.pathname === "/sns-tracker" ||
    url.pathname === "/sns-tracker.html" ||
    url.pathname.startsWith("/data/") ||
    url.pathname === "/kinemedical-fix.js" ||
    // 키네펜 448 상세 v29 상단 갤러리 스크립트·영상 (카페24 업로더 mp4 불가 → 외부 호스팅)
    url.pathname.startsWith("/kinepen-pdp/") ||
    // 새 자사몰(v70) 배경 영상 mp4 — 카페24 업로더 mp4 불가
    url.pathname.startsWith("/am70/") ||
    url.pathname === "/careers" ||
    url.pathname === "/careers.html" ||
    url.pathname === "/careers-culture" ||
    url.pathname === "/careers-culture.html" ||
    url.pathname === "/careers-benefit" ||
    url.pathname === "/careers-benefit.html" ||
    url.pathname === "/careers-process" ||
    url.pathname === "/careers-process.html" ||
    url.pathname === "/careers-jobs" ||
    url.pathname === "/careers-jobs.html" ||
    url.pathname === "/careers-faq" ||
    url.pathname === "/careers-faq.html" ||
    // 채용 페이지에서 쓰는 공개 이미지 (인증 걸리면 깨져 보임)
    url.pathname === "/cs-25.jpg" ||
    url.pathname === "/es-808.jpg" ||
    url.pathname === "/ws-200.jpg" ||
    url.pathname === "/youtube-channel.jpg" ||
    url.pathname.startsWith("/careers-img/") ||
    // 키네펜 465 히든링크 구매옵션 세트 카드 이미지 (카페24가 base64 차단 → 외부 URL 호스팅)
    url.pathname === "/kinepen-set1.jpg" ||
    url.pathname === "/kinepen-set2.jpg" ||
    url.pathname === "/kinepen-set3.jpg" ||
    url.pathname === "/2026-team-structure" ||
    url.pathname === "/2026-team-structure.html" ||
    url.pathname === "/onboarding-guide" ||
    url.pathname === "/onboarding-guide.html" ||
    url.pathname === "/onboarding-guide-v2" ||
    url.pathname === "/onboarding-guide-v2.html" ||
    url.pathname === "/onboarding-guide-kim-myunghui" ||
    url.pathname === "/onboarding-guide-kim-myunghui.html" ||
    url.pathname === "/onboarding-guide-danhee" ||
    url.pathname === "/onboarding-guide-danhee.html" ||
    url.pathname === "/onboarding-guide-hojin" ||
    url.pathname === "/onboarding-guide-hojin.html" ||
    url.pathname === "/jungmin-request" ||
    url.pathname === "/jungmin-request.html" ||
    url.pathname === "/customer-experience-map" ||
    url.pathname === "/customer-experience-map.html" ||
    url.pathname === "/ceo-decision-framework" ||
    url.pathname === "/ceo-decision-framework.html" ||
    url.pathname === "/affiliate-system" ||
    url.pathname === "/affiliate-system.html" ||
    url.pathname === "/kinemedical-growth-masterplan" ||
    url.pathname === "/kinemedical-growth-masterplan.html" ||
    url.pathname === "/tenex-worldview" ||
    url.pathname === "/tenex-worldview.html" ||
    url.pathname === "/recovery-routines" ||
    url.pathname === "/recovery-routines.html" ||
    url.pathname === "/growth-simulation" ||
    url.pathname === "/growth-simulation.html" ||
    url.pathname === "/chatbot-widget.js" ||
    url.pathname.startsWith("/api/kakao-webhook")
  ) {
    return next();
  }

  const cookieHeader = req.headers.get("cookie") || "";
  const cookies = parseCookies(cookieHeader);
  const token = cookies[COOKIE_NAME];

  if (token) {
    try {
      const { payload } = await jwtVerify(token, getJwtSecret());

      // Admin-only paths
      const isAdminPath =
        url.pathname === "/admin" ||
        url.pathname === "/admin.html" ||
        url.pathname.startsWith("/api/admin");
      if (isAdminPath && payload.role !== "admin") {
        // Non-admin trying to access admin page → redirect to home
        return Response.redirect(new URL("/index.html", url.origin), 302);
      }

      const ADMIN_ONLY_PATHS = [
        '/funding', '/funding.html',
        '/profit-simulation', '/profit-simulation.html',
        '/2026-team-structure-admin', '/2026-team-structure-admin.html',
        '/cron-dashboard', '/cron-dashboard.html',
        '/deploy-dashboard', '/deploy-dashboard.html',
        '/heartbeat-dashboard', '/heartbeat-dashboard.html',
        '/project-status', '/project-status.html',
        '/agent-team-plan', '/agent-team-plan.html',
        '/ai-system', '/ai-system.html',
        '/openclaw-overview', '/openclaw-overview.html',
        '/system-status', '/system-status.html',
        '/openclaw-troubleshooting', '/openclaw-troubleshooting.html',
        '/security-dashboard', '/security-dashboard.html',
        '/skills-dashboard', '/skills-dashboard.html',
        '/tenex-os-plan', '/tenex-os-plan.html',
        '/kinemedical-app', '/kinemedical-app.html',
        '/app-tech-spec', '/app-tech-spec.html',
        '/app-unified', '/app-unified.html',
        '/1min-dosu-app', '/1min-dosu-app.html',
      ];

      const isRestrictedPath = ADMIN_ONLY_PATHS.some(p => url.pathname === p);
      if (isRestrictedPath && payload.role !== 'admin') {
        return Response.redirect(new URL('/index.html', url.origin), 302);
      }

      // Role-based path restriction
      const allowedPaths = payload.allowedPaths as string[] | undefined;
      if (allowedPaths && allowedPaths.length > 0) {
        const path = url.pathname;
        const allowed = allowedPaths.some(
          (p) => path === p || path.startsWith(p + "?") || path === p + ".html"
        );
        if (!allowed) {
          // Redirect to first allowed path
          return Response.redirect(new URL(allowedPaths[0], url.origin), 302);
        }
      }

      return next();
    } catch {
      // Invalid token — fall through to redirect
    }
  }

  const returnTo = url.pathname + url.search;
  const loginUrl = new URL("/login.html", url.origin);
  if (returnTo && returnTo !== "/") {
    loginUrl.searchParams.set("returnTo", returnTo);
  }

  return Response.redirect(loginUrl.toString(), 302);
}
