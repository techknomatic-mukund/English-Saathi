import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Card, CompleteButton, Screen, SpeakButton } from '@/components';
import { lessonKey, vocabLessons } from '@/data';
import { colors, font, spacing } from '@/theme';

export default function VocabularyLesson() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = vocabLessons.find((l) => l.id === id);
  if (!lesson) return null;

  return (
    <Screen edges={[]}>
      <Stack.Screen options={{ title: lesson.title }} />
      {lesson.words.map((w) => (
        <Card key={w.id} style={{ gap: spacing.sm }}>
          <View style={styles.head}>
            <View style={{ flex: 1 }}>
              <Text style={styles.en}>{w.en}</Text>
              <Text style={styles.mr}>{w.mr}</Text>
            </View>
            <SpeakButton text={w.en} />
          </View>
          <View style={styles.example}>
            <View style={{ flex: 1 }}>
              <Text style={font.body}>{w.example}</Text>
              <Text style={font.small}>{w.exampleMr}</Text>
            </View>
            <SpeakButton text={w.example} size={16} />
          </View>
        </Card>
      ))}
      <CompleteButton lessonKey={lessonKey('vocab', lesson.id)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  en: { fontSize: 22, fontWeight: '800', color: colors.text },
  mr: { fontSize: 18, color: colors.primary, fontWeight: '600' },
  example: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.sm },
});
