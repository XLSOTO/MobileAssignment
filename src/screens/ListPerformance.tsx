// Task 1: ScrollView vs FlatList with 1,000 items
import React, { useState } from 'react';
import { View, Text, ScrollView, FlatList, Pressable, StyleSheet } from 'react-native';
import { theme } from '../theme';

const DATA = Array.from({ length: 1000 }, (_, i) => ({ id: String(i), title: `Item ${i + 1}` }));
const ROW_HEIGHT = 56;

const Row = React.memo(({ title }: { title: string }) => (
  <View style={styles.row}><Text style={styles.rowText}>{title}</Text></View>
));

export default function ListPerformance() {
  const [mode, setMode] = useState<'scroll' | 'flat'>('flat');
  const startRef = React.useRef(Date.now());
  const [mountMs, setMountMs] = useState<number | null>(null);

  const switchMode = (m: 'scroll' | 'flat') => { startRef.current = Date.now(); setMountMs(null); setMode(m); };
  const onLayout = () => setMountMs(prev => prev ?? Date.now() - startRef.current);

  return (
    <View style={styles.container}>
      <View style={styles.toggle}>
        {(['scroll', 'flat'] as const).map(m => (
          <Pressable key={m} onPress={() => switchMode(m)} style={[styles.btn, mode === m && styles.btnActive]}>
            <Text style={mode === m ? styles.btnTextActive : styles.btnText}>{m === 'scroll' ? 'ScrollView' : 'FlatList'}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.hint}>Open Dev Menu → "Perf Monitor" (or Android "Profile GPU rendering") and scroll fast.</Text>
      {mountMs !== null && <Text style={styles.hint}>Layout ready ~{mountMs} ms after screen mount</Text>}

      {mode === 'scroll' ? (
        // Renders ALL 1000 rows immediately -> slow mount, high memory
        <ScrollView onLayout={onLayout}>
          {DATA.map(item => <Row key={item.id} title={item.title} />)}
        </ScrollView>
      ) : (
        // Virtualized: only renders rows near the viewport
        <FlatList
          onLayout={onLayout}
          data={DATA}
          keyExtractor={i => i.id}
          renderItem={({ item }) => <Row title={item.title} />}
          getItemLayout={(_, index) => ({ length: ROW_HEIGHT, offset: ROW_HEIGHT * index, index })}
          initialNumToRender={12}
          windowSize={7}
          removeClippedSubviews
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  toggle: { flexDirection: 'row', padding: theme.spacing.md, gap: theme.spacing.sm },
  btn: { flex: 1, padding: theme.spacing.sm, borderRadius: theme.radius.md, borderWidth: 1, borderColor: theme.colors.border, alignItems: 'center' },
  btnActive: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  btnText: { color: theme.colors.text },
  btnTextActive: { color: theme.colors.primaryText, fontWeight: '700' },
  hint: { paddingHorizontal: theme.spacing.md, paddingBottom: theme.spacing.sm, color: theme.colors.textMuted, ...theme.typography.caption },
  row: { height: ROW_HEIGHT, justifyContent: 'center', paddingHorizontal: theme.spacing.md, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.colors.border, backgroundColor: theme.colors.surface },
  rowText: { color: theme.colors.text, ...theme.typography.body },
});
