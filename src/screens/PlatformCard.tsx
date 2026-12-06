// Task 3: shadow on iOS (shadow* props) vs elevation on Android
import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { theme } from '../theme';

export default function PlatformCard() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Platform Card</Text>
        <Text style={styles.body}>Running on: {Platform.OS}</Text>
        <Text style={styles.body}>
          {Platform.OS === 'ios' ? 'Shadow via shadowColor/Offset/Opacity/Radius' : 'Shadow via elevation'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: theme.spacing.lg },
  card: {
    backgroundColor: theme.colors.surface,   // Android elevation needs an opaque background
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    ...theme.shadow.card,                     // iOS: shadow*, Android: elevation
  },
  title: { color: theme.colors.text, marginBottom: theme.spacing.sm, ...theme.typography.title },
  body: { color: theme.colors.textMuted, ...theme.typography.body },
});
