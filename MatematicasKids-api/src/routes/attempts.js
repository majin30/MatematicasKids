import { Router } from "express";
import { attempts } from "../store/memoryStore.js";

export const attemptsRouter = Router();

attemptsRouter.post("/", (req, res) => {
  const {
    childId,
    op,
    a,
    b,
    userAnswer,
    correctAnswer,
    isCorrect,
    ageGroup,
  } = req.body || {};

  if (!childId) return res.status(400).json({ error: "childId es requerido" });
  if (!op) return res.status(400).json({ error: "op es requerido" });

  attempts.push({
    childId,
    op,
    a,
    b,
    userAnswer,
    correctAnswer,
    isCorrect: !!isCorrect,
    ageGroup,
    createdAt: new Date().toISOString(),
  });

  return res.json({ ok: true });
});
