import { authVerify } from "@/lib/auth-apis";
import { query } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const auth = await authVerify(request);
    if (auth instanceof NextResponse) return auth;

    const userId = auth?.userId;

    const { id: attempt_id } = await request.json();

    if (!attempt_id) {
      return NextResponse.json({ error: "Attempt id is required" }, { status: 400 })
    }

    const queryString = `
    with selected_resposne AS ( 
      select * from responses 
      where attempt_id = $1 and user_id = $2
      )
      select q.title, q.type, ans.answer_text from selected_resposne as ans
      join questions as q
     on q.id=ans.question_id
     order by q.created_at asc
    `
    const res = await query(queryString, [attempt_id, userId]).then(res => res.rows);
    return NextResponse.json({ answers: res })
  }
  catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to fetch Responses" }, { status: 500 });
  }
}