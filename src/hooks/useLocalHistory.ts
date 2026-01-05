import { useEffect, useState } from "react";
import { HistoryEntry } from "../types/meals";

const STORAGE_KEY = "prima:history";

const safeParse = (value: string | null): HistoryEntry[] => {
  if (!value) return [];
  try {
    return JSON.parse(value) as HistoryEntry[];
  } catch {
    return [];
  }
};

export const useLocalHistory = () => {
  const [entries, setEntries] = useState<HistoryEntry[]>(() => {
    if (typeof window === "undefined") return [];
    return safeParse(window.localStorage.getItem(STORAGE_KEY));
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const addEntry = (entry: Omit<HistoryEntry, "id" | "decidedAt">) => {
    const decidedAt = new Date().toISOString();
    setEntries((prev) => {
      const filtered = prev.filter((item) => item.meal.id !== entry.meal.id);
      const id = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`;
      return [{ ...entry, id, decidedAt }, ...filtered];
    });
  };

  return { entries, addEntry, setEntries };
};
