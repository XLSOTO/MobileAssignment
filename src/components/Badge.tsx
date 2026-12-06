import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

export default function Badge({ label, color = theme.colors.success }: { label: string; color?: string }) {
  return (
    <View style={[styles.badge, { backgroundColor: color }]}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', paddingHorizontal: theme.spacing.sm + 2, paddingVertical: theme.spacing.xs, borderRadius: theme.radius.pill },
  text: { color: theme.colors.primaryText, ...theme.typography.caption },
});
