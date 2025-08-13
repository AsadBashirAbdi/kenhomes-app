import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Pressable,
  Alert,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { Invoice } from '../hooks/useData';

type InvoiceDetailRouteProp = RouteProp<{ params: { invoice: Invoice } }, 'params'>;

export default function InvoiceDetailScreen() {
  const route = useRoute<InvoiceDetailRouteProp>();
  const { invoice } = route.params;

  const isPaid = invoice.status === 'paid';

  const handlePayPress = () => {
    Alert.alert(
      'Betala faktura',
      `Vill du betala faktura ${invoice.number} på ${invoice.amount.toLocaleString()} kr?`,
      [
        { text: 'Avbryt', style: 'cancel' },
        { text: 'Betala', onPress: () => Alert.alert('Betalning', 'Fakturan är nu betald!') }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.invoiceNumber}>{invoice.number}</Text>
          <Text style={styles.description}>{invoice.description}</Text>
          <Text style={styles.amount}>{invoice.amount.toLocaleString()} kr</Text>
          
          <View style={[styles.statusBadge, isPaid ? styles.paidBadge : styles.unpaidBadge]}>
            <Text style={[styles.statusText, isPaid ? styles.paidText : styles.unpaidText]}>
              {isPaid ? 'Betald' : 'Obetald'}
            </Text>
          </View>
        </View>
        
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Faktura detaljer</Text>
          
          {Object.entries(invoice.details).map(([key, value]) => (
            <View key={key} style={styles.detailRow}>
              <Text style={styles.detailLabel}>{key}</Text>
              <Text style={styles.detailValue}>{value.toLocaleString()} kr</Text>
            </View>
          ))}
          
          <View style={styles.divider} />
          
          <View style={styles.detailRow}>
            <Text style={styles.totalLabel}>Totalt</Text>
            <Text style={styles.totalValue}>{invoice.amount.toLocaleString()} kr</Text>
          </View>
          
          <View style={styles.dateInfo}>
            <Text style={styles.dateLabel}>
              {isPaid ? 'Betald datum:' : 'Förfallodatum:'}
            </Text>
            <Text style={styles.dateValue}>
              {isPaid ? invoice.paidDate : invoice.dueDate}
            </Text>
          </View>
        </View>
        
        {!isPaid && (
          <View style={styles.actionContainer}>
            <Pressable style={styles.payButton} onPress={handlePayPress}>
              <Ionicons name="card" size={20} color="white" />
              <Text style={styles.payButtonText}>Betala nu</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  
  content: {
    flex: 1,
  },
  
  header: {
    backgroundColor: theme.colors.bg,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    alignItems: 'center',
  },
  
  invoiceNumber: {
    color: theme.colors.accent,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  
  description: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  
  amount: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  
  paidBadge: {
    backgroundColor: '#E8F5E8',
  },
  
  unpaidBadge: {
    backgroundColor: '#FFE8E8',
  },
  
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  
  paidText: {
    color: '#2E7D33',
  },
  
  unpaidText: {
    color: '#D32F2F',
  },
  
  detailsContainer: {
    margin: theme.spacing.lg,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
  },
  
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 16,
  },
  
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  
  detailLabel: {
    fontSize: 14,
    color: theme.colors.subtext,
    textTransform: 'capitalize',
  },
  
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
  },
  
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 12,
  },
  
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  
  dateInfo: {
    marginTop: 16,
    alignItems: 'center',
  },
  
  dateLabel: {
    fontSize: 12,
    color: theme.colors.subtext,
    marginBottom: 4,
  },
  
  dateValue: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
  },
  
  actionContainer: {
    padding: theme.spacing.lg,
  },
  
  payButton: {
    backgroundColor: theme.colors.brand,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: theme.radius.md,
  },
  
  payButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
