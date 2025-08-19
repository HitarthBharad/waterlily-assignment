import { createUser, findUserByEmail, signJwt, validatePassword } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json({ error: "Email & Password is required" }, { status: 400 });
  }

  try {
    const user = await findUserByEmail(email);

    if (!user) {
      return NextResponse.json({ error: "Invalid Credentials" }, { status: 401 });
    }

    const isPasswordValid = validatePassword(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json({ error: "Invalid Credentials" }, { status: 401 });
    }

    const token = signJwt({ userId: user.id });
    const res = NextResponse.json({ user: { id: user.id, email: user.email } }, { status: 200 });
    res.cookies.set('token', token, { httpOnly: true, path: '/', maxAge: 3600 });
    return res;
  }
  catch (err) {
    return NextResponse.json({ error: "Something went wrong!" }, { status: 500 });
  }
}