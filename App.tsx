import React, { useState } from 'react';
import { SafeAreaView, View, Text, Pressable, StyleSheet, StatusBar, Platform } from 'react-native';
import ListPerformance from './src/screens/ListPerformance';
import FlexboxLayout from './src/screens/FlexboxLayout';
import PlatformCard from './src/screens/PlatformCard';
import DesignTokens from './src/screens/DesignTokens';
import { theme } from './src/theme';

const TABS = [
  { key: 'list', label: '1 List', Screen: ListPerformance },
  { key: 'flex', label: '2 Flex', Screen: FlexboxLayout },
  { key: 'card', label: '3 Card', Screen: PlatformCard },
  { key: 'theme', label: '4 Theme', Screen: DesignTokens },
];

export default function App() {
  const [active, setActive] = useState('list');
  const { Screen } = TABS.find(t => t.key === active)!;
  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.tabs}>
        {TABS.map(t => (
          <Pressable key={t.key} onPress={() => setActive(t.key)} style={[styles.tab, active === t.key && styles.tabActive]}>
            <Text style={[styles.tabText, active === t.key && styles.tabTextActive]}>{t.label}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.body}><Screen /></View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.background, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  tabs: { flexDirection: 'row' },
  tab: { flex: 1, padding: theme.spacing.md, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: theme.colors.primary },
  tabText: { color: theme.colors.textMuted },
  tabTextActive: { color: theme.colors.primary, fontWeight: '700' },
  body: { flex: 1 },
});
