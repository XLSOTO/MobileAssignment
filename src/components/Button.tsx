import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

export default function Button({ label, onPress }: { label: string; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.button}>
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: theme.colors.primary, paddingVertical: theme.spacing.sm + 4, paddingHorizontal: theme.spacing.lg, borderRadius: theme.radius.md, alignItems: 'center' },
  text: { color: theme.colors.primaryText, ...theme.typography.button },
});
