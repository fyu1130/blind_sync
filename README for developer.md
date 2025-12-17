# 🎉 Blind Sync — Developer README

## 📌 プロジェクト概要

### **プロジェクト名**

**Blind Sync**（ブラインド・シンク）

### **プロジェクトの目的**

Blind Sync は  
**MBTI × お酒の嗜好 × AI 質問生成 × 回答一致スコア**  
の 4 軸を元に、4 人グループの相性を分析・可視化するアプリケーションです。

参加者は 4 つの質問に回答し、  
**性格の相性 × 回答の一致度 × 飲み方の相性** を総合して算出、  
**相性ランキング TOP ペアを表示します。**

### **主な機能**

- AI による質問生成（LM Studio + Local LLM）
- 名前 / MBTI / 好きなお酒の登録
- 回答に基づく相性スコア計算
- **相性可視化ゲージ UI**
- 完全ローカル動作（API キー不要 / プライバシー安全設計）

### **対象ユーザー**

- 開発者向け / 飲み会幹事 / 心理学イベント運営

### **対応 OS**

| OS      | 動作状況   |
| ------- | ---------- |
| Windows | 使用確認済 |
| macOS   | 予定       |
| Linux   | 予定       |

---

## 🛠 インストール手順

### **必要な環境**

| Software  | Version                 |
| --------- | ----------------------- |
| Node.js   | `v24.11.0`              |
| npm       | `11.6.1`                |
| LM Studio | 最新版                  |
| LLM Model | `Qwen2.5 1.5B Instruct` |

---

### **Next.js アプリのセットアップ**

```bash
git clone https://github.com/your/blind-sync.git
cd blind-sync
npm install
npm run dev
```

## 🌐 ブラウザでアクセス

http://localhost:3000

---

## 🤖 LM Studio のセットアップ

### ① インストール

公式サイト：  
https://lmstudio.ai/

Windows 64bit：  
https://lmstudio.ai/download/latest/win32/x64

### ② モデルのダウンロード

1. LM Studio を起動
2. 左の **Models → Search** を選択
3. 検索欄に `qwen 1.5b instruct` と入力
4. 表示された **Qwen2.5 1.5B Instruct** を選択しダウンロード

### ③ ローカルサーバを起動

1. 左の **Developer** を開く
2. **Local Server** を選択
3. **Start Server** を押して起動

### ④ 利用 API

POST エンドポイント：

```bash
POST http://localhost:1234/v1/chat/completions
```

---

## 🎮 使用方法

### ① 参加者を登録

- 名前、MBTI、好きなお酒を入力
- 4 名入力すると自動で質問ページへ遷移

### ② 質問に回答

- AI が生成した 4 問に **Yes / No** で回答

### ③ 結果表示

- 相性スコアランキング表示
- ゲージ UI で可視化
- プロフィール＆回答一覧表示
- もう一度診断ボタンで再チャレンジ可能

---

## 📂 ディレクトリ構成

```bash
/app
  /questions
  /result
  /api/get-questions
/lib
  matchCalculator.ts      # 相性演算ロジック
/LMdatas
  /drinks                 # お酒データ
  /mbti                   # MBTI飲み方傾向
/styles
  Result.module.css
  Questions.module.css
  Chat.module.css
```

---

## 🧠 相性スコアロジック

```ts
totalScore = answerScore * 0.7 + mbtiScore * 0.15 + drinkScore * 0.05;
```

---

## 🤖 AI 質問生成ルール

**条件**

- Yes/No 回答形式
- 4 問固定
- 質問は重複禁止
- 第 4 問は必ず「お酒関連」
- 出力は JSON 配列のみ：

```json
["Q1", "Q2", "Q3", "Q4"]
```

---

## 🤝 コントリビューション方法

Blind Sync ではコントリビューションを歓迎します。

### 1. Issue / バグ報告

GitHub Issues から報告してください：  
https://github.com/your/blind-sync/issues

### 2. 開発フロー

```bash
git checkout -b feature-branch
# 修正または新機能追加
git commit -m "fix: improve score visualization"
git push origin feature-branch
```

### 3. PR ガイドライン

- 変更理由を明確に記載する
- UI 変更を行った場合はスクリーンショットを添付
- lint error が出ない状態にする

---

## 📄 ライセンス

本プロジェクトは **MIT License** のもとで提供されています。  
詳細は `LICENSE` ファイルを参照してください。

---

## 🚀 今後の追加予定 (Roadmap)

- 4 → 6 → 8 名にスケール
- QR 共有 / Websocket リアルタイム参加
- Firestore / Supabase DB 保存
- ペア画像 UI & エモート演出
- イベントモード（司会者 UI）

## 改善点

- 質問データベース作成
- 追加機能（対話感）：相性結果出た後のアドバイス AI へ（個人個人に対してのアドバイスを表示ボタン、MBTI ごとに変えるだけ）
