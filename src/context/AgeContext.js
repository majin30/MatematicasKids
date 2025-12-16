import React, { createContext, useContext, useMemo, useState } from "react";

const AgeContext = createContext(null);

export function AgeProvider({ children }) {
  const [ageGroup, setAgeGroup] = useState("7-8");

  const value = useMemo(() => ({ ageGroup, setAgeGroup }), [ageGroup]);
  return <AgeContext.Provider value={value}>{children}</AgeContext.Provider>;
}

export function useAge() {
  const ctx = useContext(AgeContext);
  if (!ctx) throw new Error("useAge must be used inside AgeProvider");
  return ctx;
}
