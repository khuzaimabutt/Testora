import { authMiddleware, redirectToSignIn } from "@clerk/nextjs";
import { NextResponse } from "next/server";

export default authMiddleware({
  // These pages use no account data. Skipping Clerk here avoids its first-visit
  // loading screen, so they open straight away and without the account service.
  ignoredRoutes: ["/", "/about", "/sample-test", "/demo", "/demo/(.*)"],
  publicRoutes: ["/api/demo(.*)", "/api/cron(.*)"],
  afterAuth: (auth, req) => {
    if (auth.userId && auth.isPublicRoute) {
      const path = "/dashboard";
      const redirect = new URL(path, req.url);
      return NextResponse.redirect(redirect);
    }
    if (!auth.userId && !auth.isPublicRoute) {
      return NextResponse.redirect(new URL("/sign-in", req.url));
    }
  },
});

export const config = {
  // Protects all routes, including api/trpc.
  // See https://clerk.com/docs/references/nextjs/auth-middleware
  // for more information about configuring your Middleware
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
