import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

type Participant = {
  name: string;
  mbti: string;
  drink: string;
};

export async function POST(req: Request) {
  try {
    const { participants } = await req.json() as { participants: Participant[] };

    if (!participants || participants.length !== 4) {
      throw new Error("4人分の参加者データが必要です");
    }

    const baseDir = path.join(process.cwd(), "LMdatas");

    // ---- JSON読み込み ----
    const mbtiData = await Promise.all(
      participants.map((p: Participant) =>
        fs.readFile(path.join(baseDir, "mbti", `${p.mbti}.json`), "utf-8")
      )
    );

    const drinkData = await Promise.all(
      participants.map((p: Participant) =>
        fs.readFile(path.join(baseDir, "drinks", `${p.drink}.json`), "utf-8")
      )
    );

    // ========= 🔥 ここだけ変更（JSONまとめ処理）=========
    const mbtiMerged = JSON.stringify(
      mbtiData.map((d) => JSON.parse(d)),
      null,
      2
    );

    const drinkMerged = JSON.stringify(
      drinkData.map((d) => JSON.parse(d)),
      null,
      2
    );
    // =====================================================

const systemPrompt = `
あなたは必ず ONLY JSON を返すアシスタントです。

【出力形式】
["質問1","質問2","質問3","質問4"]

【質問の型】
必ずこの形式にしてください：
「〜する方？」で終わる Yes/No 問い

【質問条件】
- 必ず一次元配列 ONLY
- 必ず「〜方？」で終わる Yes/No 問い
- 要素数4つ
- 各質問は18〜28文字
- 質問文のみ、説明文・句読点なし
- 同じ意味や言い換え禁止（全て異なる切り口）
- 必ず「比較が起きやすい問い」にする（Yes/No傾向分かれるもの）

【質問テーマ】
1〜3 → MBTI傾向から差が出る恋愛観・価値観・人間関係スタイルの質問
4 → お酒の飲み方/酔い方/ペース/好み/雰囲気の違いが出る質問
`;

// ---- LLM プロンプト ----
const userPrompt = `
===== PARTICIPANT PROFILES =====
${JSON.stringify(
  participants.map((p, i) => ({
    name: p.name,
    mbti: p.mbti,
    drink: p.drink,
    mbti_profile: JSON.parse(mbtiData[i]),
    drink_profile: JSON.parse(drinkData[i]),
  })),
  null,
  2
)}

⬇️ この4人が違う答えになりやすい質問を返してください。
配列のみ返すこと。
`;

// 🔥 Debug log: 実際にLLMに渡すプロンプト表示
console.log("===== DEBUG: PROMPT SENT TO LLM =====");
console.log(systemPrompt);
console.log(userPrompt);
console.log("======================================");
    // ============================================

    const response = await fetch("http://localhost:1234/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "qwen2.5-1.5b-instruct",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.7,
        max_tokens: 150,
      }),
    });

    const data = await response.json();
    let raw = data.choices?.[0]?.message?.content || "";

    raw = raw
      .replace(/```json|```/gi, "")
      .replace(/\r|\n/g, "")
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/,\s*]/g, "]")
      .replace(/"\s+"/g, '","')
      .replace(/^[^{\[\]]*?(\[)/, "$1")
      .replace(/(\])[^{\[\]]*$/, "$1")
      .trim();

    let questions: string[] = [];
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        questions = parsed.filter((q: unknown) => typeof q === "string");
      }
    } catch {
      throw new Error("JSON破損");
    }

    questions = questions.slice(0, 4);
    while (questions.length < 4) {
      questions.push("酔うと陽気になる？");
    }

    return NextResponse.json({ questions });

  } catch (error) {
    console.log("⚠ JSON parse error → fallback", error);

    return NextResponse.json({
      questions: [
        "初対面で距離近い？",
        "恋は直感で動く？",
        "沈黙気まずいタイプ？",
        "酔うと陽気になる？"
      ]
    });
  }
}
