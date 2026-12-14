import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { OptionButton, OptionState, SpeakButton } from '@/components';
import { colors, font, spacing } from '@/theme';

interface Props {
  prompt: string;
  speakText?: string;
  options: string[];
  answer: string;
  onAnswered: (correct: boolean) => void;
}

/** Shared by MCQ and fill-in-the-blank questions. */
export function ChoiceQuestion({ prompt, speakText, options, answer, onAnswered }: Props) {
  const [picked, setPicked] = useState<string | null>(null);

  const pick = (o: string) => {
    if (picked) return;
    setPicked(o);
    onAnswered(o === answer);
  };

  const stateOf = (o: string): OptionState => {
    if (!picked) return 'idle';
    if (o === answer) return 'correct';
    if (o === picked) return 'wrong';
    return 'idle';
  };

  return (
    <View style={{ gap: spacing.lg }}>
      <View style={styles.promptRow}>
        <Text style={[font.h2, styles.prompt]}>{prompt}</Text>
        {speakText ? <SpeakButton text={speakText} /> : null}
      </View>
      <View style={{ gap: spacing.sm }}>
        {options.map((o) => (
          <OptionButton key={o} label={o} state={stateOf(o)} onPress={() => pick(o)} disabled={!!picked} />
        ))}
      </View>
      {picked ? (
        <Text style={{ color: picked === answer ? colors.success : colors.error, fontWeight: '700' }}>
          {picked === answer ? 'Correct! 🎉' : `Not quite. Correct answer: ${answer}`}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  promptRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  prompt: { flex: 1 },
});
