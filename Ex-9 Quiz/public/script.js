const quizForm = document.getElementById("quiz-form");
const submitBtn = document.getElementById("submit-btn");

async function loadQuestions() {
  const res = await fetch("/api/questions");
  const questions = await res.json();

  questions.forEach((q, index) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <p class="question">${index + 1}. ${q.question}</p>
      ${q.options.map(
        (opt) => `
        <label>
          <input type="radio" name="q${index}" value="${opt}">
          ${opt}
        </label><br>`
      ).join("")}
      <hr>
    `;
    quizForm.appendChild(div);
  });
}

submitBtn.addEventListener("click", async (e) => {
  e.preventDefault();

  const formData = new FormData(quizForm);
  const answers = [];
  const res = await fetch("/api/questions");
  const questions = await res.json();

  questions.forEach((_, index) => {
    answers.push(formData.get(`q${index}`));
  });

  const response = await fetch("/api/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ answers })
  });

  const result = await response.json();
  localStorage.setItem("score", result.score);
  localStorage.setItem("total", result.total);

  window.location.href = "result.html";
});

loadQuestions();
