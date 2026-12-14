import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme';
import { speak } from '@/services/speech';

export function SpeakButton({ text, size = 20 }: { text: string; size?: number }) {
  return (
    <Pressable
      onPress={() => speak(text)}
      hitSlop={8}
      accessibilityLabel={`Pronounce ${text}`}
      style={({ pressed }) => [styles.btn, { width: size * 1.9, height: size * 1.9, borderRadius: size }, pressed && { opacity: 0.7 }]}
    >
      <Ionicons name="volume-high" size={size} color={colors.primary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
});
