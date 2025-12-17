"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "../../styles/Questions.module.css";

export default function QuestionsPage() {
  const router = useRouter();

  const [participants, setParticipants] = useState<any[]>([]);
  const [questions, setQuestions] = useState<string[]>([]);
  const [currentPerson, setCurrentPerson] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<any>({});

  // 🌟 参加者データ読み込み
  useEffect(() => {
    const saved = localStorage.getItem("participants");
    if (!saved) {
      router.push("/");
      return;
    }
    setParticipants(JSON.parse(saved));
  }, []);

  // 🌟 質問API call
  useEffect(() => {
    if (participants.length < 4) return; // 4人揃うまで待つ

    async function loadQuestions() {
      try {
        const res = await fetch("/api/get-questions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ participants }),
        });

        const data = await res.json();
        setQuestions(data.questions);
        localStorage.setItem("questions", JSON.stringify(data.questions));

      } catch (e) {
        setQuestions([
          "初対面でも距離近め？",
          "恋は勢いでいく？",
          "雰囲気より言葉派？",
          "酔うとテンション上がる？",
        ]);
      }
    }

    loadQuestions();
  }, [participants]);

  // 🌟 読み込み中のレンダリング
  if (participants.length < 4 || questions.length === 0) {
    return <main className={styles.loading}>質問生成中…🍷</main>;
  }

  const person = participants[currentPerson];
  const question = questions[currentQuestion];

  const options = [
    "はい",
    "いいえ",
    "どちらかというとはい",
    "どちらかというといいえ",
  ];

  const handleAnswer = (option: string) => {
    const name = person.name;
    const updated = { ...answers };

    if (!updated[name]) updated[name] = [];
    updated[name].push(option);
    setAnswers(updated);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else if (currentPerson < participants.length - 1) {
      setCurrentPerson(currentPerson + 1);
      setCurrentQuestion(0);
    } else {
      localStorage.setItem("answers", JSON.stringify(updated));
      router.push("/result");
    }
  };

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.name}>🎤 {person.name} さんの番です</h2>

        <p className={styles.question}>
          👉 Q{currentQuestion + 1}. {question}
        </p>

        <div className={styles.options}>
          {options.map((opt, idx) => (
            <button
              key={idx}
              className={styles.optionBtn}
              onClick={() => handleAnswer(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        <p className={styles.progress}>
          {currentPerson + 1}人目 / {participants.length}人　
          （質問 {currentQuestion + 1} / {questions.length}）
        </p>
      </div>
    </main>
  );
}
