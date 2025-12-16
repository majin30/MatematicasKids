import AsyncStorage from "@react-native-async-storage/async-storage";

const ATTEMPTS_KEY = "MK_ATTEMPTS_V1";

async function readAttempts() {
  const raw = await AsyncStorage.getItem(ATTEMPTS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeAttempts(attempts) {
  await AsyncStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts));
}

function emptySummary() {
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

function buildSummary(attempts, childId) {
  const s = emptySummary();
  const list = attempts.filter((x) => x.childId === childId);

  for (const a of list) {
    s.totalAttempts += 1;
    if (a.isCorrect) s.correctAttempts += 1;
    else s.wrongAttempts += 1;

    const op = a.op || "add";
    if (!s.byOp[op]) s.byOp[op] = { total: 0, correct: 0, wrong: 0 };

    s.byOp[op].total += 1;
    if (a.isCorrect) s.byOp[op].correct += 1;
    else s.byOp[op].wrong += 1;
  }

  return s;
}

export const api = {
  // ✅ para tu botón "Probar API"
  async health() {
    return { ok: true, mode: "local" };
  },

  // ✅ guarda intento local
  async saveAttempt(payload) {
    const attempts = await readAttempts();

    const record = {
      id: payload.id || `att_${Date.now()}_${Math.random().toString(16).slice(2)}`,
      createdAt: Date.now(),
      childId: payload.childId,
      ageGroup: payload.ageGroup,
      op: payload.op, // add/sub/mul/div
      a: payload.a,
      b: payload.b,
      userAnswer: payload.userAnswer,
      correctAnswer: payload.correctAnswer,
      isCorrect: !!payload.isCorrect,
    };

    attempts.push(record);
    await writeAttempts(attempts);

    return { ok: true, saved: true, record };
  },

  // ✅ resumen local
  async getProgressSummary(childId) {
    const attempts = await readAttempts();
    return buildSummary(attempts, childId);
  },

  // ✅ alias si tu UI llama getProgress
  async getProgress(childId) {
    return api.getProgressSummary(childId);
  },

  // ✅ reinicia progreso solo de ese niño
  async resetProgress(childId) {
    const attempts = await readAttempts();
    const filtered = attempts.filter((a) => a.childId !== childId);
    await writeAttempts(filtered);
    return { ok: true, reset: true };
  },
};
