import React, { useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Screen } from '@/components';
import { useProgress } from '@/context/ProgressContext';
import { PASS_PERCENT, getLevelMeta, levelType } from '@/data/levels';
import { colors, font, radius, spacing } from '@/theme';
import type { QuizType } from '@/types';

const PRACTICE: { type: QuizType; title: string; icon: string }[] = [
  { type: 'mcq', title: 'Words', icon: 'list' },
  { type: 'fill', title: 'Fill blanks', icon: 'ellipsis-horizontal' },
  { type: 'translate', title: 'Translate', icon: 'language' },
  { type: 'mixed', title: 'Mixed', icon: 'shuffle' },
];

const NODE = 76;
const ROW = 118;
const SWING = 80;
const xOf = (i: number) => Math.sin(i * 0.85) * SWING;

export default function QuizHome() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { results } = useProgress();

  const best = useMemo(() => {
    const b: Record<number, number> = {};
    for (const r of results) {
      const m = /^level-(\d+)$/.exec(r.type);
      if (!m || !r.total) continue;
      const id = Number(m[1]);
      b[id] = Math.max(b[id] ?? 0, Math.round((r.score / r.total) * 100));
    }
    return b;
  }, [results]);

  const passed = (id: number) => (best[id] ?? 0) >= PASS_PERCENT;
  // first level that is not passed yet
  let current = 1;
  while (passed(current)) current++;

  // Only the zone you are in is shown. The next zone appears once this one is cleared.
  let zoneEnd = current;
  while (getLevelMeta(zoneEnd + 1).band === getLevelMeta(current).band) zoneEnd++;
  const nextZone = getLevelMeta(zoneEnd + 1);
  const data = useMemo(() => Array.from({ length: zoneEnd }, (_, i) => i + 1), [zoneEnd]);

  const footer = (
    <View style={styles.locked}>
      <Ionicons name="lock-closed" size={22} color={colors.muted} />
      <View style={{ flex: 1 }}>
        <Text style={font.h3}>{nextZone.band} 🔒</Text>
        <Text style={font.small}>Pass Level {zoneEnd} with {PASS_PERCENT}% to unlock the next zone.</Text>
      </View>
    </View>
  );

  const header = (
    <View style={{ gap: spacing.md, marginBottom: spacing.md }}>
      <Text style={font.h1}>Learning Path</Text>
      <Text style={font.small}>Pass a level with {PASS_PERCENT}% to unlock the next. New zones unlock as you go. The path never ends!</Text>
      <View style={styles.chips}>
        {PRACTICE.map((p) => (
          <Pressable key={p.type} style={styles.chip} onPress={() => router.push(`/quiz/${p.type}`)}>
            <Ionicons name={p.icon as never} size={16} color={colors.primary} />
            <Text style={styles.chipText}>{p.title}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );

  const renderItem = ({ item: id }: { item: number }) => {
    const meta = getLevelMeta(id);
    const prev = id > 1 ? getLevelMeta(id - 1) : null;
    const showBand = !prev || prev.band !== meta.band;
    const done = passed(id);
    const isCurrent = id === current;
    const open = id <= current;
    const cx = width / 2 - spacing.lg;
    const x = xOf(id);
    const nx = xOf(id + 1);
    const bg = done ? colors.accent : open ? colors.primary : '#CBD5E1';

    return (
      <View>
        {showBand ? (
          <View style={styles.bandPill}>
            <Text style={styles.bandText}>{meta.band}</Text>
            <Text style={styles.bandSub}>{meta.title}</Text>
          </View>
        ) : null}
        <View style={{ height: ROW }}>
          {/* dotted connector to the next node */}
          {[0.35, 0.6, 0.85].map((f) => (
            <View
              key={f}
              style={[styles.dot, { left: cx + x + (nx - x) * f - 5 + 0, top: NODE / 2 + (ROW - NODE / 2) * f * 0.85 }]}
            />
          ))}
          <Pressable
            disabled={!open}
            onPress={() => router.push(`/quiz/${levelType(id)}` as never)}
            style={[styles.nodeWrap, { left: cx + x - NODE / 2 }]}
          >
            {isCurrent ? (
              <View style={styles.start}>
                <Text style={styles.startText}>START</Text>
              </View>
            ) : null}
            <View style={[styles.node, { backgroundColor: bg }, isCurrent && styles.nodeCurrent]}>
              {open ? (
                <Ionicons name={(done ? 'checkmark' : meta.icon) as never} size={34} color="#fff" />
              ) : (
                <Ionicons name="lock-closed" size={28} color="#fff" />
              )}
            </View>
            {best[id] !== undefined ? <Text style={styles.best}>{best[id]}%</Text> : null}
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <Screen scroll={false} style={{ paddingBottom: 0 }}>
      <FlatList
        data={data}
        keyExtractor={(id) => String(id)}
        renderItem={renderItem}
        ListHeaderComponent={header}
        ListFooterComponent={footer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing.xxl * 2 }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  locked: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: '#E2E8F0', borderRadius: radius.md, padding: spacing.md, marginTop: spacing.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.primarySoft, borderRadius: radius.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  chipText: { color: colors.primary, fontWeight: '700', fontSize: 13 },
  bandPill: { alignSelf: 'stretch', backgroundColor: colors.primary, borderRadius: radius.md, padding: spacing.md, marginVertical: spacing.md },
  bandText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  bandSub: { color: '#E0E7FF', fontSize: 13 },
  dot: { position: 'absolute', width: 10, height: 10, borderRadius: 5, backgroundColor: '#CBD5E1' },
  nodeWrap: { position: 'absolute', top: 0, width: NODE, alignItems: 'center' },
  node: { width: NODE, height: NODE, borderRadius: NODE / 2, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 6, borderBottomColor: 'rgba(0,0,0,0.2)' },
  nodeCurrent: { borderWidth: 4, borderColor: '#C7D2FE' },
  start: { position: 'absolute', top: -26, backgroundColor: '#fff', borderRadius: radius.sm, paddingHorizontal: 10, paddingVertical: 3, borderWidth: 2, borderColor: colors.primary, zIndex: 2 },
  startText: { color: colors.primary, fontWeight: '800', fontSize: 12 },
  best: { marginTop: 2, fontSize: 12, fontWeight: '700', color: colors.muted },
});
