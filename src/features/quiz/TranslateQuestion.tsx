import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '@/components';
import { colors, font, radius, spacing } from '@/theme';
import { isTranslationCorrect } from './generate';

interface Props {
  promptMr: string;
  bank: string[];
  answer: string[];
  onAnswered: (correct: boolean) => void;
}

/** Marathi -> English: build the sentence by tapping words in order. */
export function TranslateQuestion({ promptMr, bank, answer, onAnswered }: Props) {
  const [chosen, setChosen] = useState<number[]>([]); // indexes into bank
  const [checked, setChecked] = useState<boolean | null>(null);

  const toggle = (i: number) => {
    if (checked !== null) return;
    setChosen((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]));
  };

  const check = () => {
    const ok = isTranslationCorrect(chosen.map((i) => bank[i]), answer);
    setChecked(ok);
    onAnswered(ok);
  };

  return (
    <View style={{ gap: spacing.lg }}>
      <Text style={font.small}>Translate to English</Text>
      <Text style={[font.h1, { fontSize: 22 }]}>{promptMr}</Text>

      <View style={[styles.answerBox, checked === true && styles.ok, checked === false && styles.bad]}>
        {chosen.map((i) => (
          <Pressable key={i} onPress={() => toggle(i)} style={[styles.chip, styles.chipOn]}>
            <Text style={styles.chipOnText}>{bank[i]}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.bank}>
        {bank.map((w, i) => (
          <Pressable key={i} onPress={() => toggle(i)} disabled={chosen.includes(i)} style={[styles.chip, chosen.includes(i) && { opacity: 0.3 }]}>
            <Text style={styles.chipText}>{w}</Text>
          </Pressable>
        ))}
      </View>

      {checked === null ? (
        <AppButton title="Check" onPress={check} disabled={chosen.length === 0} />
      ) : (
        <Text style={{ color: checked ? colors.success : colors.error, fontWeight: '700' }}>
          {checked ? 'Correct! 🎉' : `Not quite. Correct answer: ${answer.join(' ')}`}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  answerBox: {
    minHeight: 64,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  ok: { borderColor: colors.success, backgroundColor: colors.successSoft },
  bad: { borderColor: colors.error, backgroundColor: colors.errorSoft },
  bank: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: radius.pill, backgroundColor: colors.card, borderWidth: 1.5, borderColor: colors.border },
  chipOn: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  chipText: { fontSize: 16, fontWeight: '600', color: colors.text },
  chipOnText: { fontSize: 16, fontWeight: '600', color: colors.primary },
});
