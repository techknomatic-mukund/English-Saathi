import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppButton, Card, ProgressBar, Screen, StatTile } from '@/components';
import { useProgress } from '@/context/ProgressContext';
import { colors, font, spacing } from '@/theme';


export default function Profile() {
  const p = useProgress();

  const confirmReset = () =>
    Alert.alert('Reset progress?', 'This deletes all completed lessons and quiz scores on this device.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: () => p.reset() },
    ]);

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={36} color={colors.primary} />
        </View>
        <View>
          <Text style={font.h1}>Learner</Text>
          <Text style={font.small}>Progress is saved on this device</Text>
        </View>
      </View>

      <Card style={{ gap: spacing.sm }}>
        <Text style={font.h3}>Lessons completed</Text>
        <ProgressBar value={p.lessonProgress} />
        <Text style={font.small}>
          {p.completedCount} of {p.totalLessons}
        </Text>
      </Card>

      <View style={styles.row}>
        <StatTile icon="ribbon" label="Quizzes taken" value={`${p.quizzesTaken}`} tint={colors.accent} tintSoft={colors.accentSoft} />
        <StatTile icon="stats-chart" label="Average" value={`${p.averageScore}%`} tint={colors.teal} tintSoft={colors.tealSoft} />
        <StatTile icon="trophy" label="Best" value={`${p.bestScore}%`} tint={colors.pink} tintSoft={colors.pinkSoft} />
      </View>

      <AppButton title="Reset progress" variant="danger" onPress={confirmReset} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  avatar: { width: 68, height: 68, borderRadius: 34, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', gap: spacing.md },
});
