import React from 'react';
import { useRouter } from 'expo-router';
import { ListRow, Screen, SectionHeader } from '@/components';
import { useProgress } from '@/context/ProgressContext';
import { grammarTopics, lessonKey, sentenceSets, vocabLessons } from '@/data';
import { colors } from '@/theme';

export default function Learn() {
  const router = useRouter();
  const p = useProgress();
  const count = (type: 'vocab' | 'grammar' | 'sentences', ids: string[]) =>
    ids.filter((id) => p.isComplete(lessonKey(type, id))).length;

  return (
    <Screen>
      <SectionHeader title="Learn" subtitle="Pick a topic and start practising" />
      <ListRow
        icon="book"
        title="Vocabulary"
        subtitle={`शब्दसंग्रह · ${count('vocab', vocabLessons.map((l) => l.id))}/${vocabLessons.length} done`}
        onPress={() => router.push('/learn/vocabulary')}
      />
      <ListRow
        icon="create"
        title="Basic Grammar"
        subtitle={`व्याकरण · ${count('grammar', grammarTopics.map((l) => l.id))}/${grammarTopics.length} done`}
        tint={colors.teal}
        tintSoft={colors.tealSoft}
        onPress={() => router.push('/learn/grammar')}
      />
      <ListRow
        icon="chatbubbles"
        title="Daily Sentences"
        subtitle={`रोजची वाक्ये · ${count('sentences', sentenceSets.map((l) => l.id))}/${sentenceSets.length} done`}
        tint={colors.pink}
        tintSoft={colors.pinkSoft}
        onPress={() => router.push('/learn/sentences')}
      />
    </Screen>
  );
}
