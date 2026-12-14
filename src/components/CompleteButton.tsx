import React from 'react';
import { AppButton } from './AppButton';
import { useProgress } from '@/context/ProgressContext';

/** Marks a lesson as completed (persisted in SQLite). */
export function CompleteButton({ lessonKey }: { lessonKey: string }) {
  const { isComplete, completeLesson } = useProgress();
  const done = isComplete(lessonKey);
  return (
    <AppButton
      title={done ? '✓ Completed' : 'Mark as completed'}
      variant={done ? 'secondary' : 'primary'}
      disabled={done}
      onPress={() => completeLesson(lessonKey)}
    />
  );
}
