/**
 * @fileoverview Persists score and furthest-reached stage to localStorage,
 * so a student's progress survives a page refresh. No backend - this is a
 * client-side-only activity.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */
import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'srpRefactorLab_progress';

/** @returns {{ score: number, bestScore: number }} */
function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { score: 0, bestScore: 0 };
    const parsed = JSON.parse(raw);
    return { score: 0, bestScore: parsed.bestScore ?? 0 };
  } catch {
    return { score: 0, bestScore: 0 };
  }
}

export function useProgress() {
  const [{ score, bestScore }, setState] = useState(loadProgress);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ bestScore }));
  }, [bestScore]);

  const addScore = useCallback((points) => {
    setState((prev) => {
      const score = prev.score + points;
      return { score, bestScore: Math.max(prev.bestScore, score) };
    });
  }, []);

  const resetScore = useCallback(() => {
    setState((prev) => ({ ...prev, score: 0 }));
  }, []);

  return { score, bestScore, addScore, resetScore };
}
