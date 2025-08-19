import { authVerify } from "@/lib/auth-apis";
import { query } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: NextRequest) {
  try {
    const auth = await authVerify(request);
    if (auth instanceof NextResponse) return auth;

    const userId = auth?.userId;

    const { answers } = await request.json();

    if (!answers || !Array.isArray(answers)) {
      return NextResponse.json({ "error": "Invalid request" }, { status: 400 });
    }

    let placeholders: string[] = [];
    let values: any[] = [];

    const attempt_id = uuidv4();

    answers.forEach((ans, index) => {
      const baseIndex = index * 4;
      placeholders.push(`($${baseIndex + 1}, $${baseIndex + 2}, $${baseIndex + 3}, $${baseIndex + 4})`);
      values.push(userId, ans.questionId, attempt_id, ans.value)
    });

    const queryString = `insert into responses (user_id, question_id, attempt_id, answer_text) values ${placeholders.join(', ')}`;

    await query(queryString, values);

    return NextResponse.json({ id: attempt_id }, { status: 200 });
  }
  catch (err) {
    console.error(err);
    return NextResponse.json({ err: "Failed to save the responses" }, { status: 500 });

  }
}