import { authVerify } from "@/lib/auth-apis";
import { query } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {

    const auth = await authVerify(req);
    if (auth instanceof NextResponse) return auth;

    // const userId = auth?.userId;

    const questions = await query(`select * from questions where active=true order by created_at asc`).then(res => res.rows);
    return NextResponse.json({
      questions
    });
  }
  catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to fetch Questions" }, { status: 500 });
  }
}