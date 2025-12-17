// lib/matchCalculator.ts

import { MBTI_MATCHES } from "./mbtiMatches";

export type Participant = {
  name: string;
  mbti: string;
  drink: string;
};

export type Answers = {
  [name: string]: string[];
};

// ================================
// ① MBTI相性（15点満点）
// good → +15, bad → +5, その他 → +10
// ================================
export function calculateMbtiCompatibility(m1: string, m2: string): number {
  const key1 = m1.toUpperCase() as keyof typeof MBTI_MATCHES;
  const key2 = m2.toUpperCase() as keyof typeof MBTI_MATCHES;

  const data = MBTI_MATCHES[key1];
  if (!data) return 10;

  if (data.good.includes(key2)) return 15;
  if (data.bad.includes(key2)) return 5;
  return 10;
}

// ================================
// ② お酒ジャンル相性（5点満点）
// 完全一致 → 5、その他 → 2
// ================================
export function calculateDrinkCompatibility(d1: string, d2: string): number {
  return d1 === d2 ? 5 : 2;
}

// ================================
// ③ 質問一致度（最大90点）
// Q1〜3 → 各20点、Q4 → 30点
// ================================
export function calculateAnswerScore(ansA: string[], ansB: string[]): number {
  let score = 0;

  for (let i = 0; i < ansA.length; i++) {
    if (ansA[i] !== ansB[i]) continue;

    if (i < 3) score += 20;
    else if (i === 3) score += 30;
  }
  return score; // 最大90
}

// ================================
// ④ 総合スコア（0〜100）
// 質問一致 70% / MBTI 15% / drink 5%
// ================================
export function calculateTotalScore(a: Participant, b: Participant, answers: Answers): number {
  const ansA = answers[a.name] || [];
  const ansB = answers[b.name] || [];

  const answerRaw = calculateAnswerScore(ansA, ansB);
  const mbtiScore = calculateMbtiCompatibility(a.mbti, b.mbti); 
  const drinkScore = calculateDrinkCompatibility(a.drink, b.drink);

  const answerScaled = (answerRaw / 90) * 70;

  return Math.round(Math.min(100, answerScaled + mbtiScore + drinkScore));
}

// ================================
// ⑤ 全ペアのスコア生成（4人 → 6ペア）
// ================================
export function generateAllMatches(participants: Participant[], answers: Answers) {
  const results = [];

  for (let i = 0; i < participants.length; i++) {
    for (let j = i + 1; j < participants.length; j++) {
      const a = participants[i];
      const b = participants[j];

      const score = calculateTotalScore(a, b, answers);

      results.push({ pair: `${a.name} × ${b.name}`, score });
    }
  }

  return results.sort((a, b) => b.score - a.score);
}
