import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { font } from '@/theme';

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={styles.wrap}>
      <Text style={font.h2}>{title}</Text>
      {subtitle ? <Text style={font.small}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({ wrap: { gap: 2 } });
