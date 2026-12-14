import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getCompletedKeys, getQuizResults, markLessonComplete, resetProgress, saveQuizResult } from '@/db/progressRepo';
import { TOTAL_LESSONS } from '@/data';
import type { QuizResult, QuizType } from '@/types';

interface ProgressValue {
  ready: boolean;
  completed: Set<string>;
  results: QuizResult[];
  completedCount: number;
  totalLessons: number;
  lessonProgress: number; // 0..1
  quizzesTaken: number;
  averageScore: number; // 0..100
  bestScore: number; // 0..100
  isComplete: (key: string) => boolean;
  completeLesson: (key: string) => Promise<void>;
  recordQuiz: (type: QuizType, score: number, total: number) => Promise<void>;
  reset: () => Promise<void>;
}

const Ctx = createContext<ProgressValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [results, setResults] = useState<QuizResult[]>([]);

  const load = useCallback(async () => {
    const [keys, res] = await Promise.all([getCompletedKeys(), getQuizResults()]);
    setCompleted(new Set(keys));
    setResults(res);
  }, []);

  useEffect(() => {
    load().finally(() => setReady(true));
  }, [load]);

  const value = useMemo<ProgressValue>(() => {
    const pct = (r: QuizResult) => (r.total ? (r.score / r.total) * 100 : 0);
    const averageScore = results.length ? results.reduce((s, r) => s + pct(r), 0) / results.length : 0;
    const bestScore = results.length ? Math.max(...results.map(pct)) : 0;
    return {
      ready,
      completed,
      results,
      completedCount: completed.size,
      totalLessons: TOTAL_LESSONS,
      lessonProgress: TOTAL_LESSONS ? completed.size / TOTAL_LESSONS : 0,
      quizzesTaken: results.length,
      averageScore: Math.round(averageScore),
      bestScore: Math.round(bestScore),
      isComplete: (key) => completed.has(key),
      completeLesson: async (key) => {
        await markLessonComplete(key);
        await load();
      },
      recordQuiz: async (type, score, total) => {
        await saveQuizResult(type, score, total);
        await load();
      },
      reset: async () => {
        await resetProgress();
        await load();
      },
    };
  }, [ready, completed, results, load]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgress() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useProgress must be used inside ProgressProvider');
  return v;
}
