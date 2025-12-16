import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../api/client";
import { useSession } from "./SessionContext";

const ProgressContext = createContext(null);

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

export function ProgressProvider({ children }) {
  const { ensureChildId } = useSession();
  const [summary, setSummary] = useState(emptySummary());
  const [loading, setLoading] = useState(false);

  const refresh = async () => {
    setLoading(true);
    try {
      const childId = await ensureChildId();
      const s = await api.getProgressSummary(childId);
      setSummary(s);
    } catch {
      // en modo local esto no debería fallar, pero si falla no rompemos la UI
      setSummary(emptySummary());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo(() => ({ summary, loading, refresh }), [summary, loading]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}
