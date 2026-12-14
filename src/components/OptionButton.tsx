import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius } from '@/theme';

export type OptionState = 'idle' | 'selected' | 'correct' | 'wrong';

export function OptionButton({ label, state = 'idle', onPress, disabled }: { label: string; state?: OptionState; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        state === 'selected' && styles.selected,
        state === 'correct' && styles.correct,
        state === 'wrong' && styles.wrong,
        pressed && { opacity: 0.85 },
      ]}
    >
      <Text style={[styles.text, state === 'correct' && { color: colors.success }, state === 'wrong' && { color: colors.error }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { backgroundColor: colors.card, borderWidth: 2, borderColor: colors.border, borderRadius: radius.md, paddingVertical: 14, paddingHorizontal: 16 },
  selected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  correct: { borderColor: colors.success, backgroundColor: colors.successSoft },
  wrong: { borderColor: colors.error, backgroundColor: colors.errorSoft },
  text: { fontSize: 16, fontWeight: '600', color: colors.text },
});
