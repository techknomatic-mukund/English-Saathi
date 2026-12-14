import React from 'react';
import { Stack, useRouter } from 'expo-router';
import { ListRow, Screen } from '@/components';
import { useProgress } from '@/context/ProgressContext';
import { lessonKey, vocabLessons } from '@/data';

export default function VocabularyList() {
  const router = useRouter();
  const { isComplete } = useProgress();
  return (
    <Screen edges={[]}>
      <Stack.Screen options={{ title: 'Vocabulary' }} />
      {vocabLessons.map((l) => (
        <ListRow
          key={l.id}
          icon={l.icon}
          title={l.title}
          subtitle={`${l.titleMr} · ${l.words.length} words`}
          done={isComplete(lessonKey('vocab', l.id))}
          onPress={() => router.push(`/learn/vocabulary/${l.id}`)}
        />
      ))}
    </Screen>
  );
}
