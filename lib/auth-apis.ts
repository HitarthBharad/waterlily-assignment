import { NextRequest, NextResponse } from "next/server";
import { verifyJWTMiddleware } from "./auth-middleware";

export function authVerify(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  const payload = token ? verifyJWTMiddleware(token) : null;

  if (!payload) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  return payload;
}