import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '@/theme';

interface Props {
  icon: string;
  label: string;
  value: string;
  tint: string;
  tintSoft: string;
}

export function StatTile({ icon, label, value, tint, tintSoft }: Props) {
  return (
    <View style={[styles.tile, { backgroundColor: tintSoft }]}>
      <Ionicons name={icon as any} size={22} color={tint} />
      <Text style={[styles.value, { color: tint }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { flex: 1, borderRadius: radius.md, padding: spacing.md, gap: 2 },
  value: { fontSize: 22, fontWeight: '800', marginTop: 4 },
  label: { fontSize: 12, color: colors.muted, fontWeight: '600' },
});
