import React from 'react';
import { useRouter } from 'expo-router';
import { ListRow, Screen, SectionHeader } from '@/components';
import { colors } from '@/theme';
import type { QuizType } from '@/types';

const QUIZZES: { type: QuizType; title: string; subtitle: string; icon: string; tint: string; soft: string }[] = [
  { type: 'mcq', title: 'Word Meanings (MCQ)', subtitle: 'Choose the correct Marathi meaning', icon: 'list', tint: colors.primary, soft: colors.primarySoft },
  { type: 'fill', title: 'Fill in the Blanks', subtitle: 'Complete the grammar sentences', icon: 'ellipsis-horizontal', tint: colors.teal, soft: colors.tealSoft },
  { type: 'translate', title: 'Translation', subtitle: 'Marathi to English sentences', icon: 'language', tint: colors.pink, soft: colors.pinkSoft },
  { type: 'mixed', title: 'Mixed Quiz', subtitle: 'A bit of everything', icon: 'shuffle', tint: colors.accent, soft: colors.accentSoft },
];

export default function QuizHome() {
  const router = useRouter();
  return (
    <Screen>
      <SectionHeader title="Quiz" subtitle="10 questions per quiz" />
      {QUIZZES.map((q) => (
        <ListRow
          key={q.type}
          icon={q.icon}
          title={q.title}
          subtitle={q.subtitle}
          tint={q.tint}
          tintSoft={q.soft}
          onPress={() => router.push(`/quiz/${q.type}`)}
        />
      ))}
    </Screen>
  );
}
