import { getDb } from './database';
import type { QuizResult, QuizType } from '@/types';

export async function getCompletedKeys(): Promise<string[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<{ lesson_key: string }>('SELECT lesson_key FROM completed_lessons');
  return rows.map((r) => r.lesson_key);
}

export async function markLessonComplete(key: string): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    'INSERT OR IGNORE INTO completed_lessons (lesson_key, completed_at) VALUES (?, ?)',
    key,
    Date.now()
  );
}

export async function saveQuizResult(type: QuizType, score: number, total: number): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    'INSERT INTO quiz_results (type, score, total, taken_at) VALUES (?, ?, ?, ?)',
    type,
    score,
    total,
    Date.now()
  );
}

export async function getQuizResults(): Promise<QuizResult[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<{ id: number; type: QuizType; score: number; total: number; taken_at: number }>(
    'SELECT * FROM quiz_results ORDER BY taken_at DESC'
  );
  return rows.map((r) => ({ id: r.id, type: r.type, score: r.score, total: r.total, takenAt: r.taken_at }));
}

export async function resetProgress(): Promise<void> {
  const db = await getDb();
  await db.execAsync('DELETE FROM completed_lessons; DELETE FROM quiz_results;');
}
