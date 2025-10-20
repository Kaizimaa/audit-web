import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";


export function middleware(req: NextRequest) {
  const isLogin = true;
  const hasToken = true;
  const urlObj = new URL(req.url);
const pathname = urlObj.pathname;
  
  if (!isLogin) {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  } else if (!hasToken) {
    return new Response("Unauthorized", { status: 401 });
  }

//   if (pathname.startsWith("/auth/login")) {
//     return NextResponse.next();
//   } else {
//     return NextResponse.redirect(new URL("/home", req.url));
//   }
}

export const config = {
  matcher: ["/home/:path*", "/"],
};
