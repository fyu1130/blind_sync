"use client";

import { useEffect, useState } from "react";
import styles from "../../styles/Result.module.css";

import {
  generateAllMatches,
  Participant,
  Answers,
} from "../../lib/matchCalculator";

export default function ResultPage() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [answers, setAnswers] = useState<Answers>({});
  const [results, setResults] = useState<any[]>([]);
  const [questions, setQuestions] = useState<string[]>([]);

  // ============================
  // 1️⃣ localStorage → データ読み込み
  // ============================
  useEffect(() => {
    const savedParticipants = localStorage.getItem("participants");
    const savedAnswers = localStorage.getItem("answers");
    const savedQuestions = localStorage.getItem("questions");

    if (savedParticipants) setParticipants(JSON.parse(savedParticipants));

    if (savedAnswers) {
      const parsedAnswers = JSON.parse(savedAnswers);

      const trimmed: Answers = {};
      Object.keys(parsedAnswers).forEach((name) => {
        trimmed[name] = parsedAnswers[name].slice(0, 4);
      });

      setAnswers(trimmed);
    }

    if (savedQuestions) {
      setQuestions(JSON.parse(savedQuestions).slice(0, 4));
    }
  }, []);

  // ============================
  // 2️⃣ 相性スコアを計算
  // ============================
  useEffect(() => {
    if (participants.length >= 2 && Object.keys(answers).length > 0) {
      const resultList = generateAllMatches(participants, answers);
      setResults(resultList);
    }
  }, [participants, answers]);

  if (!participants.length) {
    return (
      <main className={styles.container}>
        <p className={styles.notice}>⚠ データがありません。最初からやり直してください。</p>
      </main>
    );
  }

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>💘 Blind Sync — 結果発表！</h1>

        {/* ================================
            ❓ 出題された質問
        ================================= */}
        <section className={styles.section}>
          <h2 className={styles.subtitle}>❓ 今回の質問</h2>
          <ul className={styles.questionList}>
            {questions.map((q, i) => (
              <li key={i} className={styles.questionItem}>
                Q{i + 1}. {q}
              </li>
            ))}
          </ul>
        </section>

        {/* ================================
            👥 参加者プロフィール
        ================================= */}
        <section className={styles.section}>
          <h2 className={styles.subtitle}>👥 参加者プロフィール</h2>

          <div className={styles.profileList}>
            {participants.map((p, i) => (
              <div key={i} className={styles.profileCard}>
                <h3>{p.name}</h3>
                <p>MBTI：{p.mbti}</p>
                <p>お酒：{p.drink}</p>
                <p>回答：{answers[p.name]?.join(" / ") || "なし"}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================================
            💞 相性ランキング
        ================================= */}
        <section className={styles.section}>
          <h2 className={styles.subtitle}>💞 相性ランキング TOP ペア</h2>

          {results.map((r, idx) => (
            <div key={idx} className={styles.resultRow}>
              <div className={styles.pair}>{idx + 1}. {r.pair}</div>

              <div className={styles.gaugeWrapper}>
                <div
                  className={styles.gauge}
                  style={{
                    width: `${r.score}%`,
                    backgroundColor:
                      r.score >= 80 ? "#4ecca3" :
                      r.score >= 60 ? "#d6c08a" : "#d9534f",
                  }}
                />
              </div>

              <div className={styles.score}>{r.score}%</div>
            </div>
          ))}
        </section>

        <button className={styles.retryBtn} onClick={() => (window.location.href = "/")}>
          🔁 もう一度診断する
        </button>
      </div>
    </main>
  );
}
