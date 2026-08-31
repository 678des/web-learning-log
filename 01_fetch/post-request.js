const form = document.querySelector("#decision-form");

form.addEventListener("submit", handleSubmit);

async function handleSubmit(e) {
  console.log("フェッチ開始します");
  e.preventDefault();

  const goal = document.querySelector("#goal").value;
  const worry = document.querySelector("#worry").value;

  const res = await fetch("/api/decisions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      goal,
      worry,
    }),
  });

  const data = await res.json();

  console.log(data);
}

//このコードでは、以下を実装
// フォーム
//  ↓
// fetch
//  ↓
// POST
//  ↓
// APIが受け取る
//  ↓
// JSON

//先に進めるには。。。。
// API
//  ↓
// Prisma
//  ↓
// SQL
//  ↓
// PostgreSQL
