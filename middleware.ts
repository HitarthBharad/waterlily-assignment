import { NextRequest, NextResponse } from "next/server";
import { verifyJWTMiddleware } from "./lib/auth-middleware";

export async function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value;

  if (!token || !await verifyJWTMiddleware(token)) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
}


export const config = {
  matcher: ['/form/:path*', '/review/:path*'],
};