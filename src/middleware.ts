import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const SESSION_COOKIE = 'el-pro-session';

const PRIVATE_PREFIXES = [
  '/admin',
  '/app',
  '/pro',
  '/client',
  '/login',
  '/commercial',
  '/test-pdfs',
  '/ssc-cgl',
];

function applyNoIndex(response: NextResponse) {
  response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  return response;
}

export async function middleware(request: NextRequest) {
  const hostname = (request.headers.get('host') || '').toLowerCase();
  const pathname = request.nextUrl.pathname;
  const search = request.nextUrl.search || '';
  const proto = request.headers.get('x-forwarded-proto');
  const isLocalhost =
    hostname.includes('localhost') ||
    hostname.startsWith('127.0.0.1') ||
    hostname.startsWith('[::1]');

  // ─── 0. Canonical HTTPS + Non-WWW 301 Permanent Redirect ─────────────
  if (!isLocalhost && (hostname.startsWith('www.') || proto === 'http')) {
    const canonicalHost = hostname.replace(/^www\./, '');
    return NextResponse.redirect(
      new URL(`https://${canonicalHost}${pathname}${search}`),
      301
    );
  }

  // Dynamic subdomain path rewriter supporting nested routes
  const rewriteSubdomain = (baseRoute: string, noIndex = false) => {
    const targetPath = pathname.startsWith(baseRoute)
      ? pathname
      : pathname === '/'
        ? baseRoute
        : `${baseRoute}${pathname}`;
    const res = NextResponse.rewrite(new URL(targetPath, request.url));
    return noIndex ? applyNoIndex(res) : res;
  };

  // ─── ADMIN Subdomain (private, noindex) ──────────────────────────────
  if (hostname.startsWith('admin.agnaa.in') || hostname.startsWith('admin.localhost')) {
    return rewriteSubdomain('/admin', true);
  }

  // ─── PRO Subdomain (auth enforced BEFORE rewrite, private, noindex) ──
  if (hostname.startsWith('pro.agnaa.in') || hostname.startsWith('pro.localhost')) {
    const session = request.cookies.get(SESSION_COOKIE);
    const isLoginPath = pathname === '/login' || pathname === '/pro/login';

    if (isLoginPath) {
      if (session?.value) {
        return NextResponse.redirect(new URL('/', request.url));
      }
      return rewriteSubdomain('/pro', true);
    }

    if (!session?.value) {
      return NextResponse.redirect(new URL('/pro/login', request.url));
    }

    return rewriteSubdomain('/pro', true);
  }

  // ─── BLOG / Journal Subdomain → canonical 301 to agnaa.in/blog ───────
  if (hostname.startsWith('blog.agnaa.in')) {
    let targetPath = '/blog';
    if (pathname.startsWith('/post/')) {
      targetPath = `/blog/${pathname.slice('/post/'.length)}`;
    } else if (pathname.startsWith('/blog/')) {
      targetPath = pathname;
    } else if (pathname !== '/' && pathname !== '/blog') {
      targetPath = `/blog${pathname}`;
    }
    return NextResponse.redirect(new URL(`https://agnaa.in${targetPath}${search}`), 301);
  }

  if (hostname.startsWith('blog.localhost')) {
    return rewriteSubdomain('/blog');
  }

  // ─── MAP / GeoGIS Subdomain ──────────────────────────────────────────
  if (hostname.startsWith('map.agnaa.in') || hostname.startsWith('map.localhost')) {
    return rewriteSubdomain('/map');
  }

  // ─── ARC Studio Canvas Subdomain ─────────────────────────────────────
  if (hostname.startsWith('arc.agnaa.in') || hostname.startsWith('arc.localhost')) {
    return rewriteSubdomain('/arc');
  }

  // ─── CALC / Precision Calculator Subdomain → canonical 301 ───────────
  if (hostname.startsWith('calc.agnaa.in')) {
    const targetPath = pathname === '/' ? '/calc' : pathname.startsWith('/calc') ? pathname : `/calc${pathname}`;
    return NextResponse.redirect(new URL(`https://agnaa.in${targetPath}${search}`), 301);
  }

  if (hostname.startsWith('calc.localhost')) {
    return rewriteSubdomain('/calc');
  }

  // ─── SEVA / Foundation & Education Subdomains ────────────────────────
  if (
    hostname.startsWith('seva.agnaa.in') ||
    hostname.startsWith('seva.localhost') ||
    hostname.startsWith('edu.agnaa.in') ||
    hostname.startsWith('edu.localhost') ||
    hostname.startsWith('earth.agnaa.in') ||
    hostname.startsWith('earth.localhost')
  ) {
    return rewriteSubdomain('/foundation');
  }

  // ─── PRO Auth Protection on main host (cookie-based, noindex) ────────
  if (pathname.startsWith('/pro')) {
    const session = request.cookies.get(SESSION_COOKIE);
    const isLoginPage = pathname === '/pro/login';

    if (isLoginPage) {
      if (session?.value) {
        return NextResponse.redirect(new URL('/pro', request.url));
      }
      return applyNoIndex(NextResponse.next());
    }

    if (!session?.value) {
      return NextResponse.redirect(new URL('/pro/login', request.url));
    }

    return applyNoIndex(NextResponse.next());
  }

  // ─── Shop Subdomain ──────────────────────────────────────────────────
  if (hostname.startsWith('shop.agnaa.in') || hostname.startsWith('shop.localhost')) {
    return rewriteSubdomain('/shop');
  }

  if (pathname.startsWith('/shop') && !hostname.startsWith('shop.') && !isLocalhost) {
    return NextResponse.redirect(new URL('https://shop.agnaa.in', request.url), 301);
  }

  // ─── Legacy Redirects (301 Permanent) ────────────────────────────────
  if (pathname === '/contact' || pathname === '/inquire' || pathname === '/inquiry') {
    return NextResponse.redirect(new URL('/start-project', request.url), 301);
  }

  if (
    pathname === '/geo' ||
    pathname === '/geo/' ||
    pathname === '/codex' ||
    pathname.startsWith('/codex/')
  ) {
    return NextResponse.redirect(new URL('/calc', request.url), 301);
  }

  if (pathname === '/portfolio' || pathname === '/portfolio/') {
    return NextResponse.redirect(new URL('/design-studio', request.url), 301);
  }

  if (pathname === '/construction-cost' || pathname === '/calculators') {
    return NextResponse.redirect(new URL('/calc', request.url), 301);
  }

  if (pathname === '/cost' && !hostname.startsWith('cost.agnaa.in')) {
    return NextResponse.redirect(new URL('/calc', request.url), 301);
  }

  if (pathname === '/construction') {
    return NextResponse.redirect(new URL('/constructions', request.url), 301);
  }

  // ─── Cost Subdomain ──────────────────────────────────────────────────
  if (hostname.startsWith('cost.agnaa.in')) {
    return rewriteSubdomain('/cost');
  }

  // ─── Agnaa Intelligence / AI Subdomain ───────────────────────────────
  if (pathname.startsWith('/agnaa-intelligence')) {
    if (!hostname.startsWith('ai.') && !isLocalhost) {
      return NextResponse.redirect(new URL('https://ai.agnaa.in', request.url), 301);
    }
    if (pathname === '/agnaa-intelligence') {
      return NextResponse.redirect(new URL('/', request.url), 301);
    }
  }

  if (hostname.startsWith('ai.agnaa.in') || hostname.startsWith('ai.localhost')) {
    return rewriteSubdomain('/agnaa-intelligence');
  }

  // ─── Brand Subdomain ─────────────────────────────────────────────────
  if (hostname.startsWith('brand.enthalpylabs.com') || hostname.startsWith('brand.localhost')) {
    return rewriteSubdomain('/brand');
  }

  // ─── Client Subdomain (private, noindex) ─────────────────────────────
  if (
    hostname.startsWith('client.agnaa.in') ||
    hostname.startsWith('client.localhost') ||
    hostname.startsWith('clients.agnaa.in')
  ) {
    return rewriteSubdomain('/client', true);
  }

  // ─── Noindex header for internal/portal routes ───────────────────────
  if (PRIVATE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return applyNoIndex(NextResponse.next());
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.webp|.*\\.svg|.*\\.gif|.*\\.mp4|.*\\.pdf|.*\\.exe|.*\\.dmg|.*\\.zip).*)',
  ],
};
