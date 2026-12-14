import React from 'react';
import { Stack, useRouter } from 'expo-router';
import { ListRow, Screen } from '@/components';
import { useProgress } from '@/context/ProgressContext';
import { lessonKey, sentenceSets } from '@/data';
import { colors } from '@/theme';

export default function SentenceList() {
  const router = useRouter();
  const { isComplete } = useProgress();
  return (
    <Screen edges={[]}>
      <Stack.Screen options={{ title: 'Daily Sentences' }} />
      {sentenceSets.map((s) => (
        <ListRow
          key={s.id}
          icon={s.icon}
          title={s.title}
          subtitle={`${s.titleMr} · ${s.items.length} sentences`}
          tint={colors.pink}
          tintSoft={colors.pinkSoft}
          done={isComplete(lessonKey('sentences', s.id))}
          onPress={() => router.push(`/learn/sentences/${s.id}`)}
        />
      ))}
    </Screen>
  );
}
