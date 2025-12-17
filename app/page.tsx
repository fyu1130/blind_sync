"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "../styles/Chat.module.css";

type UserData = {
  id: number;
  name: string;     // ← nickname を name に統一
  mbti: string;
  drink: string;
};

export default function ChatEntry() {
  const router = useRouter();

  const TOTAL = 4;

  const [users, setUsers] = useState<UserData[]>([]);
  const [name, setName] = useState("");   // ← setNickname → setName
  const [mbti, setMbti] = useState("");
  const [drink, setDrink] = useState("");

  // --- チャットメッセージ ---
  const [messages, setMessages] = useState<string[]>([
    "🍸 Blind Sync へようこそ！",
    "Bot: 参加者1人目の名前・MBTI・好きなお酒を教えてね！"
  ]);

  // チャット追加
  const addMsg = (msg: string) => {
    setMessages((prev) => [...prev, msg]);
  };

  // 入力完了処理
  const handleNext = () => {
    if (!name || !mbti || !drink) {
      alert("名前・MBTI・お酒をすべて入力してください🍷");
      return;
    }

    const newUser: UserData = {
      id: users.length + 1,
      name,     // nickname → name
      mbti,
      drink,
    };

    const updated = [...users, newUser];
    setUsers(updated);

    // チャットに反映
    addMsg(`👤 ${name}（${mbti} × ${drink}）を登録しました！`);

    // 次の人へ
    if (updated.length < TOTAL) {
      addMsg(`Bot: 次の参加者 ${updated.length + 1}人目を教えてね！`);
    } else {
      addMsg("🎯 全員の入力が完了しました！ 質問ページへ移動します…");

      localStorage.setItem("participants", JSON.stringify(updated));

      setTimeout(() => {
        router.push("/questions");
      }, 1300);
    }

    // リセット
    setName("");
    setMbti("");
    setDrink("");
  };

  return (
  <main className={styles.container}>
    <div className={styles.card}>
      <div className={styles.chatWindow}>
        {messages.map((msg, index) => {
          const isBot =
            msg.startsWith("Bot") ||
            msg.startsWith("🍸") ||
            msg.startsWith("🎯");
          return (
            <div key={index} className={isBot ? styles.botMessage : styles.userMessage}>
              {msg}
            </div>
          );
        })}
      </div>

      <div className={styles.inputArea}>
        <input
          type="text"
          placeholder="ニックネーム"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select value={mbti} onChange={(e) => setMbti(e.target.value)}>
          <option value="">MBTI</option>
          {[
            "INTJ","INTP","ENTJ","ENTP",
            "INFJ","INFP","ENFJ","ENFP",
            "ISTJ","ISFJ","ESTJ","ESFJ",
            "ISTP","ISFP","ESTP","ESFP",
          ].map((t) => <option key={t}>{t}</option>)}
        </select>

        <select value={drink} onChange={(e) => setDrink(e.target.value)}>
          <option value="">お酒</option>
          {[
            { label: "ビール", value: "beer" },
            { label: "カクテル", value: "cocktail" },
            { label: "韓国酒・マッコリ", value: "korean" },
            { label: "ノンアル", value: "nonalcohol" },
            { label: "日本酒", value: "sake" },
            { label: "焼酎", value: "shochu" },
            { label: "サワー", value: "sour" },
            { label: "梅酒", value: "umeshu" },
            { label: "ウイスキー", value: "whisky" },
            { label: "ワイン", value: "wine" },
          ].map((d) => (
            <option key={d.value} value={d.value}>{d.label}</option>
          ))}
        </select>

        <button onClick={handleNext}>送信</button>
      </div>
    </div>
  </main>
);

}
