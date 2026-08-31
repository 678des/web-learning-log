const form = document.querySelector("#decision-form");
console.log("yomikomi開始しまう");
form.addEventListener("submit", handleSubmit);

async function handleSubmit(e) {
  console.log("フェッチ開始しまう");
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
