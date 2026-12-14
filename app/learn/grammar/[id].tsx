import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Card, CompleteButton, Screen, SectionHeader, SpeakButton } from '@/components';
import { grammarTopics, lessonKey } from '@/data';
import { colors, font, spacing } from '@/theme';

export default function GrammarLesson() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const topic = grammarTopics.find((t) => t.id === id);
  if (!topic) return null;

  return (
    <Screen edges={[]}>
      <Stack.Screen options={{ title: topic.title }} />
      <Card style={{ gap: spacing.md }}>
        <Text style={styles.titleMr}>{topic.titleMr}</Text>
        {topic.explanationMr.map((line, i) => (
          <Text key={i} style={font.body}>
            • {line}
          </Text>
        ))}
      </Card>

      <SectionHeader title="Examples" subtitle="उदाहरणे" />
      {topic.examples.map((ex, i) => (
        <Card key={i} style={styles.example}>
          <View style={{ flex: 1 }}>
            <Text style={styles.en}>{ex.en}</Text>
            <Text style={font.small}>{ex.mr}</Text>
          </View>
          <SpeakButton text={ex.en} />
        </Card>
      ))}

      <CompleteButton lessonKey={lessonKey('grammar', topic.id)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  titleMr: { fontSize: 18, fontWeight: '800', color: colors.teal },
  example: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  en: { fontSize: 17, fontWeight: '700', color: colors.text },
});
