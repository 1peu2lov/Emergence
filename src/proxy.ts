import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

function getAdminBasePath() {
  return (
    process.env.NEXT_PUBLIC_ADMIN_BASE_PATH ??
    process.env.ADMIN_BASE_PATH ??
    ""
  )
    .trim()
    .replace(/^\/+|\/+$/g, "");
}

export default clerkMiddleware(async (auth, request) => {
  const { pathname } = request.nextUrl;
  const adminBase = getAdminBasePath();

  // Hide the internal /admin filesystem routes from the public internet.
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return new NextResponse(null, { status: 404 });
  }

  if (!adminBase) {
    return;
  }

  const isSecretAdmin =
    pathname === `/${adminBase}` || pathname.startsWith(`/${adminBase}/`);
  const isPublicAdminAuth = pathname === `/${adminBase}/login`;

  if (pathname === `/${adminBase}/sign-up`) {
    return new NextResponse(null, { status: 404 });
  }

  if (isSecretAdmin && !isPublicAdminAuth) {
    await auth.protect({
      unauthenticatedUrl: new URL(
        `/${adminBase}/login`,
        request.url,
      ).toString(),
    });
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
