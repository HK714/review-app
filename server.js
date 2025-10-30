// server.js
const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

// データファイルのパス
const DATA_FILE = path.join(__dirname, "data.json");

// JSONパース用のミドルウェア
app.use(express.json());

// publicフォルダの中身を公開（HTMLやJS）
app.use(express.static("public"));

// GET /reviews：レビュー一覧取得
app.get("/reviews", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  res.json(data);
});

// POST /reviews：レビューを保存
app.post("/reviews", (req, res) => {
  const review = req.body;
  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  data.push(review); // 新しいレビューを追加
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  res.status(201).json({ message: "レビューを保存しました。" });
});

// サーバー起動
app.listen(PORT, () => {
  console.log(`http://localhost:${PORT} でサーバー起動中`);
});
