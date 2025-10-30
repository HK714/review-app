// public/main.js
const form = document.getElementById("review-form");
const list = document.getElementById("reviews");

// 投稿フォーム送信時
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const review = {
    name: document.getElementById("name").value,
    comment: document.getElementById("comment").value,
    rating: parseInt(document.getElementById("rating").value)
  };

  await fetch("/reviews", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(review)
  });

  form.reset(); // 入力フォームを空にする
  loadReviews(); // 最新のレビューを表示
});

// レビューを読み込む関数
async function loadReviews() {
  const res = await fetch("/reviews");
  const reviews = await res.json();
  list.innerHTML = reviews.map(r =>
    `<li><strong>${r.name}</strong>：${r.comment} (${r.rating}/5)</li>`
  ).join("");
}

loadReviews(); // 初回ロード時に一覧表示
