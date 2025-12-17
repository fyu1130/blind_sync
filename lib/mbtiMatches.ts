// lib/mbtiMatches.ts

export type MbtiCode =
  | "ENFJ" | "ENFP" | "ENTJ" | "ENTP"
  | "ESFJ" | "ESFP" | "ESTJ" | "ESTP"
  | "INFJ" | "INFP" | "INTJ" | "INTP"
  | "ISFJ" | "ISFP" | "ISTJ" | "ISTP";

export type MbtiMatchConfig = {
  good: MbtiCode[];
  bad: MbtiCode[];
};

export const MBTI_MATCHES: Record<MbtiCode, MbtiMatchConfig> = {
  ENFJ: { good: ["INFP", "ISFP", "INTP"], bad: ["ESTJ", "ISTJ"] },
  ENFP: { good: ["INFJ", "INTJ", "ENTJ"], bad: ["ISTP", "ISFJ"] },
  ENTJ: { good: ["INFP", "INTP", "ENFP"], bad: ["ISFP", "ESFP"] },
  ENTP: { good: ["INFJ", "INTJ", "INFP"], bad: ["ISFJ", "ESFJ"] },

  ESFJ: { good: ["ISFP", "ESTP", "ESFP"], bad: ["INTP", "ENTP"] },
  ESFP: { good: ["ISTP", "ESFJ", "ENFJ"], bad: ["INFJ", "INTJ"] },
  ESTJ: { good: ["ISTJ", "ESTP", "ISFJ"], bad: ["INFP", "ENFP"] },
  ESTP: { good: ["ISFJ", "ISTJ", "ESFJ"], bad: ["INFJ", "INFP"] },

  INFJ: { good: ["ENFP", "ENTP", "INFP"], bad: ["ESTP", "ESFP"] },
  INFP: { good: ["ENFJ", "ENFP", "ENTJ"], bad: ["ESTJ", "ESTP"] },
  INTJ: { good: ["ENFP", "ENTP", "INFP"], bad: ["ESFP", "ISFP"] },
  INTP: { good: ["ENFJ", "ENTJ", "INFJ"], bad: ["ESFJ", "ESTJ"] },

  ISFJ: { good: ["ESFP", "ESTP", "ESFJ"], bad: ["ENTP", "INTP"] },
  ISFP: { good: ["ESFJ", "ESTP", "ENFJ"], bad: ["ENTJ", "INTJ"] },
  ISTJ: { good: ["ESTJ", "ISFJ", "ISTP"], bad: ["ENFP", "INFP"] },
  ISTP: { good: ["ESFP", "ESTP", "ISTJ"], bad: ["ENFP", "INFJ"] },
} as const;
