import React from 'react';
import { Stack, useRouter } from 'expo-router';
import { ListRow, Screen } from '@/components';
import { useProgress } from '@/context/ProgressContext';
import { grammarTopics, lessonKey } from '@/data';
import { colors } from '@/theme';

export default function GrammarList() {
  const router = useRouter();
  const { isComplete } = useProgress();
  return (
    <Screen edges={[]}>
      <Stack.Screen options={{ title: 'Basic Grammar' }} />
      {grammarTopics.map((t) => (
        <ListRow
          key={t.id}
          icon={t.icon}
          title={t.title}
          subtitle={t.titleMr}
          tint={colors.teal}
          tintSoft={colors.tealSoft}
          done={isComplete(lessonKey('grammar', t.id))}
          onPress={() => router.push(`/learn/grammar/${t.id}`)}
        />
      ))}
    </Screen>
  );
}
