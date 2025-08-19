import { createUser, signJwt } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json({ error: "Email & Password is required" }, { status: 400 });
  }

  try {
    const user = await createUser(email, password);
    const token = signJwt({ userId: user.id });
    const res = NextResponse.json({ user }, { status: 201 });
    res.cookies.set('token', token, { httpOnly: true, path: '/', maxAge: 3600 });
    return res;
  }
  catch (err) {
    return NextResponse.json({ error: "Something went wrong!" }, { status: 500 });
  }
}