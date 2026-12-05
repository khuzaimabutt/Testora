import { authMiddleware, redirectToSignIn } from "@clerk/nextjs";
import { NextResponse } from "next/server";
import { db } from "./lib/db";
import { getUserById } from "./actions/user";

export default authMiddleware({
  publicRoutes: ["/", "/sample-test", "/demo", "/demo/(.*)", "/api/demo(.*)", "/api/cron(.*)"],
  afterAuth: (auth, req) => {
    // Browser-only demo mode holds no account data, so signed-in visitors may open it too.
    const { pathname } = req.nextUrl;
    if (pathname === "/demo" || pathname.startsWith("/demo/")) return;
    if (auth.userId && auth.isPublicRoute) {
      // const existingUser = await db.user.findUnique({
      //   where: {
      //     id: auth.userId as string,
      //   },
      // });

      // if (!existingUser) {
      //   return NextResponse.redirect(new URL("/set-role", req.url));
      // }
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
