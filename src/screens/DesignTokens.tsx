// Task 4 demo: three components consuming theme.ts instead of hardcoded values
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { theme } from '../theme';

export default function DesignTokens() {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Card title="Design Tokens">
        <Badge label="Active" />
        <Badge label="Overdue" color={theme.colors.danger} />
        <Button label="Primary action" />
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({ content: { padding: theme.spacing.md } });
