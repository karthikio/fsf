import express from "express";
import fs from "fs";
import path from "path";
import bodyParser from "body-parser";
import { fileURLToPath } from "url";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

const questionsPath = path.join(__dirname, "questions.json");

// ✅ API to get questions
app.get("/api/questions", (req, res) => {
  fs.readFile(questionsPath, "utf-8", (err, data) => {
    if (err) return res.status(500).send("Error reading questions file");
    res.json(JSON.parse(data));
  });
});

// ✅ API to check answers and calculate score
app.post("/api/submit", (req, res) => {
  const userAnswers = req.body.answers;

  fs.readFile(questionsPath, "utf-8", (err, data) => {
    if (err) return res.status(500).send("Error reading questions file");

    const questions = JSON.parse(data);
    let score = 0;

    questions.forEach((q, index) => {
      if (userAnswers[index] === q.answer) {
        score++;
      }
    });

    res.json({ score, total: questions.length });
  });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
