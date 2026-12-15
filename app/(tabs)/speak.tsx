import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppButton, Card, Screen, SectionHeader, SpeakButton } from '@/components';
import { useSpeaking } from '@/features/speaking/useSpeaking';
import { isRecognitionAvailable } from '@/services/speechRecognition';
import type { GrammarResult } from '@/services/grammarCheck';
import { colors, font, radius, spacing } from '@/theme';

/** Shows the checked sentence with the mistakes highlighted. */
function Highlighted({ result }: { result: GrammarResult }) {
  const parts: React.ReactNode[] = [];
  let pos = 0;
  result.issues.forEach((i, idx) => {
    if (i.offset < pos) return;
    parts.push(result.checked.slice(pos, i.offset));
    parts.push(
      <Text key={idx} style={styles.wrong}>
        {result.checked.slice(i.offset, i.offset + i.length)}
      </Text>
    );
    pos = i.offset + i.length;
  });
  parts.push(result.checked.slice(pos));
  return <Text style={styles.sentence}>{parts}</Text>;
}

export default function Speaking() {
  const s = useSpeaking();

  if (!isRecognitionAvailable) {
    return (
      <Screen>
        <SectionHeader title="Speaking Practice" subtitle="बोलण्याचा सराव" />
        <Card style={{ gap: spacing.sm }}>
          <Text style={font.h2}>Development build needed</Text>
          <Text style={font.body}>
            Speaking practice uses the phone's speech recognition, which doesn't run inside Expo Go. Install the
            development build of this app (see README → "Speaking practice") and open this screen again.
          </Text>
        </Card>
      </Screen>
    );
  }

  const listening = s.phase === 'listening';
  const checking = s.phase === 'checking';
  const hint = listening
    ? 'Listening… speak a sentence, then pause'
    : checking
      ? 'Checking your sentence…'
      : s.mode === 'repeat'
        ? 'Tap the mic and repeat the correct sentence'
        : 'Tap the mic and say any sentence';

  return (
    <Screen>
      <SectionHeader title="Speaking Practice" subtitle="बोलण्याचा सराव" />

      <Text style={font.small}>Speak on any topic. बोला — मी तुमचे वाक्य तपासेन. Needs internet.</Text>

      {s.mode === 'repeat' && s.target ? (
        <Card style={styles.targetCard}>
          <Text style={styles.targetLabel}>Say this sentence</Text>
          <View style={styles.row}>
            <Text style={[styles.sentence, { color: colors.success, flex: 1 }]}>{s.target}</Text>
            <SpeakButton text={s.target} />
          </View>
          <Pressable onPress={s.skipRepeat}>
            <Text style={styles.skip}>Skip, say something new</Text>
          </Pressable>
        </Card>
      ) : null}

      <View style={styles.micWrap}>
        <Pressable
          onPress={listening ? s.stopListening : s.startListening}
          disabled={checking}
          style={({ pressed }) => [styles.mic, listening && styles.micOn, checking && { opacity: 0.5 }, pressed && { opacity: 0.85 }]}
          accessibilityLabel={listening ? 'Stop listening' : 'Start speaking'}
        >
          <Ionicons name={listening ? 'stop' : 'mic'} size={42} color="#fff" />
        </Pressable>
        <Text style={styles.hint}>{hint}</Text>
        {s.live ? <Text style={styles.live}>“{s.live}”</Text> : null}
      </View>

      {s.error ? (
        <Card style={{ backgroundColor: colors.errorSoft }}>
          <Text style={{ color: colors.error, fontWeight: '600' }}>{s.error}</Text>
        </Card>
      ) : null}

      {s.feedback ? (
        <Text style={{ fontSize: 16, fontWeight: '700', color: s.feedback.ok ? colors.success : colors.error }}>{s.feedback.text}</Text>
      ) : null}

      {s.result && s.result.issues.length > 0 ? (
        <Card style={{ gap: spacing.md }}>
          <Text style={styles.label}>You said</Text>
          <Highlighted result={s.result} />
          {s.result.corrected !== s.result.checked ? (
            <>
              <Text style={styles.label}>Correct sentence</Text>
              <View style={styles.row}>
                <Text style={[styles.sentence, { color: colors.success, flex: 1 }]}>{s.result.corrected}</Text>
                <SpeakButton text={s.result.corrected} />
              </View>
            </>
          ) : null}
          <Text style={styles.label}>What was wrong</Text>
          {s.result.issues.map((i, idx) => (
            <Text key={idx} style={font.body}>
              • {s.result!.checked.slice(i.offset, i.offset + i.length) || '…'}
              {i.replacement ? ` → ${i.replacement}` : ''}: {i.message}
            </Text>
          ))}
          {s.mode === 'repeat' ? <AppButton title="Hear it again" variant="secondary" onPress={s.replayTarget} /> : null}
        </Card>
      ) : null}

      {s.history.length > 0 ? (
        <>
          <SectionHeader title="This session" />
          {s.history.map((h) => (
            <View key={h.id} style={styles.hist}>
              <Ionicons name={h.ok ? 'checkmark-circle' : 'close-circle'} size={20} color={h.ok ? colors.success : colors.error} />
              <Text style={[font.body, { flex: 1 }]}>{h.text}</Text>
            </View>
          ))}
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  micWrap: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.lg },
  mic: { width: 96, height: 96, borderRadius: 48, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  micOn: { backgroundColor: colors.error },
  hint: { fontSize: 15, fontWeight: '600', color: colors.muted, textAlign: 'center' },
  live: { fontSize: 18, fontStyle: 'italic', color: colors.text, textAlign: 'center' },
  sentence: { fontSize: 18, fontWeight: '700', color: colors.text, lineHeight: 26 },
  wrong: { color: colors.error, textDecorationLine: 'underline' },
  label: { fontSize: 12, fontWeight: '800', color: colors.muted, textTransform: 'uppercase' },
  targetCard: { backgroundColor: colors.successSoft, gap: spacing.sm, borderRadius: radius.lg },
  targetLabel: { fontSize: 12, fontWeight: '800', color: colors.success, textTransform: 'uppercase' },
  skip: { color: colors.muted, fontWeight: '600', marginTop: spacing.xs },
  hist: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});
