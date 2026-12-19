import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { AppButton, Card, Screen } from '@/components';
import { PASS_PERCENT, getLevelMeta, levelType, parseLevelType } from '@/data/levels';
import { colors, font, spacing } from '@/theme';

export default function QuizResultScreen() {
  const { type, score, total } = useLocalSearchParams<{ type: string; score: string; total: string }>();
  const router = useRouter();
  const s = Number(score);
  const t = Number(total);
  const pct = t ? Math.round((s / t) * 100) : 0;
  const message = pct >= 80 ? 'Excellent work! 🌟' : pct >= 50 ? 'Good effort! Keep practising 💪' : 'Keep going, you will improve! 🌱';

  const levelId = parseLevelType(String(type));
  const level = levelId ? getLevelMeta(levelId) : undefined;
  const nextLevel = levelId ? getLevelMeta(levelId + 1) : undefined;
  const passed = pct >= PASS_PERCENT;

  return (
    <Screen edges={[]}>
      <Stack.Screen options={{ title: 'Result', headerBackVisible: false }} />
      <Card style={styles.card}>
        <Text style={styles.big}>{pct}%</Text>
        <Text style={font.h2}>
          {s} / {t} correct
        </Text>
        <Text style={font.body}>{message}</Text>
        {level ? (
          <Text style={[font.h3, { color: passed ? colors.success : colors.error }]}>
            {passed
              ? nextLevel ? `Level ${level.id} passed! Level ${nextLevel.id} unlocked 🔓` : ''
              : `Need ${PASS_PERCENT}% to pass Level ${level.id}`}
          </Text>
        ) : null}
      </Card>
      {level && passed && nextLevel ? (
        <AppButton title={`Start Level ${nextLevel.id}`} onPress={() => router.replace(`/quiz/${levelType(nextLevel.id)}` as never)} />
      ) : null}
      <AppButton title="Try again" variant={level && passed && nextLevel ? 'secondary' : undefined} onPress={() => router.replace(`/quiz/${type}` as never)} />
      <AppButton title="Back to quizzes" variant="secondary" onPress={() => router.dismissAll()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xxl },
  big: { fontSize: 56, fontWeight: '800', color: colors.primary },
});
