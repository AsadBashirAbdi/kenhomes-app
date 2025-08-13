import React from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '../styles/colors';
import { Spacing, FontSizes, BorderRadius } from '../styles/dimensions';

export default function FakturorScreen() {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Fakturaöversikt</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Kommande betalningar:</Text>
            <Text style={styles.summaryValue}>0 kr</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Senaste betalning:</Text>
            <Text style={styles.summaryValue}>-</Text>
          </View>
        </View>
        
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Fakturor</Text>
        </View>
        
        <View style={styles.emptyState}>
          <Ionicons 
            name="receipt-outline" 
            size={64} 
            color={Colors.textLight}
          />
          <Text style={styles.emptyTitle}>Inga fakturor</Text>
          <Text style={styles.emptySubtitle}>
            Dina fakturor kommer att visas här när de blir tillgängliga.
          </Text>
        </View>
        
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Ionicons 
              name="information-circle" 
              size={24} 
              color={Colors.info}
            />
            <Text style={styles.infoTitle}>Om betalningar</Text>
          </View>
          <Text style={styles.infoText}>
            Alla fakturor skickas digitalt och kan betalas direkt i appen. 
            Du får meddelanden när nya fakturor är tillgängliga.
          </Text>
        </View>
        
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  } as ViewStyle,
  
  content: {
    flex: 1,
  } as ViewStyle,
  
  summaryCard: {
    backgroundColor: Colors.primary,
    margin: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  } as ViewStyle,
  
  summaryTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.secondary,
    marginBottom: Spacing.md,
  } as TextStyle,
  
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  } as ViewStyle,
  
  summaryLabel: {
    fontSize: FontSizes.md,
    color: 'rgba(255, 255, 255, 0.9)',
  } as TextStyle,
  
  summaryValue: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.secondary,
  } as TextStyle,
  
  sectionHeader: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  } as ViewStyle,
  
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
  } as TextStyle,
  
  emptyState: {
    alignItems: 'center',
    padding: Spacing.xl,
    margin: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
  } as ViewStyle,
  
  emptyTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  } as TextStyle,
  
  emptySubtitle: {
    fontSize: FontSizes.md,
    color: Colors.textLight,
    textAlign: 'center',
    lineHeight: FontSizes.md * 1.4,
  } as TextStyle,
  
  infoCard: {
    backgroundColor: Colors.secondaryLight,
    margin: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  } as ViewStyle,
  
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  } as ViewStyle,
  
  infoTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.text,
    marginLeft: Spacing.sm,
  } as TextStyle,
  
  infoText: {
    fontSize: FontSizes.sm,
    color: Colors.text,
    lineHeight: FontSizes.sm * 1.4,
  } as TextStyle,
  
  bottomSpacing: {
    height: Spacing.xl,
  } as ViewStyle,
});
