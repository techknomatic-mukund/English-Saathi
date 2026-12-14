import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Card, CompleteButton, Screen, SpeakButton } from '@/components';
import { lessonKey, sentenceSets } from '@/data';
import { colors, font, spacing } from '@/theme';

export default function SentenceLesson() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const set = sentenceSets.find((s) => s.id === id);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  if (!set) return null;

  const reveal = (itemId: string) => setRevealed((r) => new Set(r).add(itemId));

  return (
    <Screen edges={[]}>
      <Stack.Screen options={{ title: set.title }} />
      <Text style={font.small}>Say the sentence in English, then tap the card to check.</Text>
      {set.items.map((item) => {
        const open = revealed.has(item.id);
        return (
          <Pressable key={item.id} onPress={() => reveal(item.id)}>
            <Card style={{ gap: spacing.sm }}>
              <Text style={styles.mr}>{item.mr}</Text>
              {open ? (
                <View style={styles.answer}>
                  <Text style={styles.en}>{item.en}</Text>
                  <SpeakButton text={item.en} />
                </View>
              ) : (
                <Text style={styles.hint}>Tap to show English</Text>
              )}
            </Card>
          </Pressable>
        );
      })}
      <CompleteButton lessonKey={lessonKey('sentences', set.id)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  mr: { fontSize: 18, fontWeight: '700', color: colors.text },
  en: { flex: 1, fontSize: 17, fontWeight: '700', color: colors.primary },
  answer: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  hint: { fontSize: 13, color: colors.muted },
});
