import { api } from "../api/client";

// op debe ser: "add" | "sub" | "mul" | "div"
export async function recordAttempt({
  childId,
  ageGroup,
  op,
  a,
  b,
  userAnswer,
  correctAnswer,
  isCorrect,
}) {
  // Validaciones rápidas
  if (!childId) throw new Error("childId missing");
  if (!op) throw new Error("op missing");

  // Enviar al backend
  return await api.saveAttempt({
    childId,
    ageGroup,
    op,
    a,
    b,
    userAnswer,
    correctAnswer,
    isCorrect,
  });
}
