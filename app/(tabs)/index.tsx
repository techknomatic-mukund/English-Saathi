import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { AppButton, Card, ListRow, ProgressBar, Screen, SectionHeader, StatTile } from '@/components';
import { useProgress } from '@/context/ProgressContext';
import { grammarTopics, lessonKey, sentenceSets, vocabLessons } from '@/data';
import { colors, font, radius, spacing } from '@/theme';

export default function Home() {
  const router = useRouter();
  const p = useProgress();

  // Suggest the first lesson the learner hasn't completed yet.
  const suggestion = (() => {
    for (const l of vocabLessons) if (!p.isComplete(lessonKey('vocab', l.id))) return { title: l.title, icon: 'book', href: `/learn/vocabulary/${l.id}` };
    for (const t of grammarTopics) if (!p.isComplete(lessonKey('grammar', t.id))) return { title: t.title, icon: 'create', href: `/learn/grammar/${t.id}` };
    for (const s of sentenceSets) if (!p.isComplete(lessonKey('sentences', s.id))) return { title: s.title, icon: 'chatbubbles', href: `/learn/sentences/${s.id}` };
    return null;
  })();

  return (
    <Screen>
      <View>
        <Text style={font.small}>Welcome back 👋</Text>
        <Text style={font.h1}>Let's speak English!</Text>
      </View>

      <Card style={styles.hero}>
        <Text style={styles.heroLabel}>Your progress</Text>
        <Text style={styles.heroValue}>
          {p.completedCount} / {p.totalLessons} lessons
        </Text>
        <ProgressBar value={p.lessonProgress} color="#fff" track="rgba(255,255,255,0.3)" />
      </Card>

      <View style={styles.row}>
        <StatTile icon="checkmark-done" label="Completed" value={`${p.completedCount}`} tint={colors.success} tintSoft={colors.successSoft} />
        <StatTile icon="ribbon" label="Quizzes" value={`${p.quizzesTaken}`} tint={colors.accent} tintSoft={colors.accentSoft} />
        <StatTile icon="trophy" label="Best score" value={`${p.bestScore}%`} tint={colors.pink} tintSoft={colors.pinkSoft} />
      </View>

      <SectionHeader title={suggestion ? 'Continue learning' : 'All lessons completed 🎉'} subtitle={suggestion ? undefined : 'Practise with a quiz to stay sharp.'} />
      {suggestion ? (
        <ListRow icon={suggestion.icon} title={suggestion.title} subtitle="Up next" onPress={() => router.push(suggestion.href as never)} />
      ) : null}

      <SectionHeader title="Practice" />
      <AppButton title="Take a quick quiz" onPress={() => router.push('/quiz/mixed')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.primary, gap: spacing.sm, borderRadius: radius.lg },
  heroLabel: { color: 'rgba(255,255,255,0.8)', fontWeight: '600' },
  heroValue: { color: '#fff', fontSize: 28, fontWeight: '800' },
  row: { flexDirection: 'row', gap: spacing.md },
});
