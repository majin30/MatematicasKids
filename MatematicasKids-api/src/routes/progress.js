import { Router } from "express";

export const progressRouter = Router();

// DB en memoria (para pruebas). Si usas BD real, aquí se reemplaza.
const attemptsByChild = new Map();

function getEmptySummary() {
  return {
    totalAttempts: 0,
    correctAttempts: 0,
    wrongAttempts: 0,
    byOp: {
      add: { total: 0, correct: 0, wrong: 0 },
      sub: { total: 0, correct: 0, wrong: 0 },
      mul: { total: 0, correct: 0, wrong: 0 },
      div: { total: 0, correct: 0, wrong: 0 },
    },
  };
}

function buildSummary(attempts) {
  const s = getEmptySummary();
  for (const a of attempts) {
    const op = a.op;
    if (!s.byOp[op]) continue;

    s.totalAttempts += 1;
    s.byOp[op].total += 1;

    if (a.isCorrect) {
      s.correctAttempts += 1;
      s.byOp[op].correct += 1;
    } else {
      s.wrongAttempts += 1;
      s.byOp[op].wrong += 1;
    }
  }
  return s;
}

// 1) Guardar intento desde Practicar
progressRouter.post("/attempt", (req, res) => {
  const { childId, op, a, b, userAnswer, correctAnswer, isCorrect, ageGroup } = req.body || {};

  if (!childId || !op) {
    return res.status(400).json({ error: "childId y op son requeridos" });
  }

  const list = attemptsByChild.get(childId) || [];
  list.push({
    id: Date.now() + Math.random(),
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
  attemptsByChild.set(childId, list);

  return res.json({ ok: true });
});

// 2) Traer resumen (para pantalla Progreso)
progressRouter.get("/summary", (req, res) => {
  const childId = req.query.childId;
  if (!childId) return res.status(400).json({ error: "childId requerido" });

  const list = attemptsByChild.get(childId) || [];
  return res.json(buildSummary(list));
});

// 3) Reset (para Ajustes)
progressRouter.post("/reset", (req, res) => {
  const { childId } = req.body || {};
  if (!childId) return res.status(400).json({ error: "childId requerido" });

  attemptsByChild.set(childId, []);
  return res.json({ ok: true });
});
