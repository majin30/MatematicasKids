import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SessionContext = createContext(null);
const CHILD_ID_KEY = "MK_CHILD_ID_V1";

function makeId() {
  return "mk_" + Math.random().toString(36).slice(2) + "_" + Date.now().toString(36);
}

export function SessionProvider({ children }) {
  const [childId, setChildId] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(CHILD_ID_KEY);
        if (saved) setChildId(saved);
        else {
          const id = makeId();
          await AsyncStorage.setItem(CHILD_ID_KEY, id);
          setChildId(id);
        }
      } catch {
        setChildId(makeId());
      }
    })();
  }, []);

  const ensureChildId = async () => {
    if (childId) return childId;
    const saved = await AsyncStorage.getItem(CHILD_ID_KEY);
    if (saved) {
      setChildId(saved);
      return saved;
    }
    const id = makeId();
    await AsyncStorage.setItem(CHILD_ID_KEY, id);
    setChildId(id);
    return id;
  };

  const value = useMemo(() => ({ childId, ensureChildId }), [childId]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used inside SessionProvider");
  return ctx;
}
