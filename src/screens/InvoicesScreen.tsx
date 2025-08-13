import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { useInvoices, Invoice } from '../hooks/useData';

function InvoiceItem({ invoice, onPress }: { invoice: Invoice; onPress: () => void }) {
  const isPaid = invoice.status === 'paid';
  
  return (
    <Pressable style={styles.invoiceItem} onPress={onPress}>
      <View style={styles.invoiceHeader}>
        <View style={styles.invoiceInfo}>
          <Text style={styles.invoiceNumber}>{invoice.number}</Text>
          <Text style={styles.invoiceDescription}>{invoice.description}</Text>
        </View>
        <View style={styles.invoiceAmount}>
          <Text style={styles.amount}>{invoice.amount.toLocaleString()} kr</Text>
          <View style={[styles.statusBadge, isPaid ? styles.paidBadge : styles.unpaidBadge]}>
            <Text style={[styles.statusText, isPaid ? styles.paidText : styles.unpaidText]}>
              {isPaid ? 'Betald' : 'Obetald'}
            </Text>
          </View>
        </View>
      </View>
      
      <View style={styles.invoiceFooter}>
        <Text style={styles.dueDate}>
          {isPaid ? `Betald: ${invoice.paidDate}` : `Förfaller: ${invoice.dueDate}`}
        </Text>
        <Ionicons name="chevron-forward" size={16} color={theme.colors.subtext} />
      </View>
    </Pressable>
  );
}

export default function InvoicesScreen() {
  const navigation = useNavigation();
  const invoices = useInvoices();

  const handleInvoicePress = (invoice: Invoice) => {
    navigation.navigate('InvoiceDetail' as never, { invoice } as never);
  };

  const unpaidInvoices = invoices.filter(invoice => invoice.status === 'unpaid');
  const paidInvoices = invoices.filter(invoice => invoice.status === 'paid');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Fakturor</Text>
        <Text style={styles.headerSubtitle}>
          {unpaidInvoices.length} obetald{unpaidInvoices.length !== 1 ? 'a' : ''} faktura{unpaidInvoices.length !== 1 ? 'r' : ''}
        </Text>
      </View>
      
      <FlatList
        data={invoices}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <InvoiceItem
            invoice={item}
            onPress={() => handleInvoicePress(item)}
          />
        )}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  
  header: {
    backgroundColor: theme.colors.bg,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  
  headerTitle: {
    color: theme.colors.accent,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
  },
  
  listContainer: {
    padding: theme.spacing.md,
  },
  
  invoiceItem: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  
  invoiceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  
  invoiceInfo: {
    flex: 1,
    marginRight: 12,
  },
  
  invoiceNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 2,
  },
  
  invoiceDescription: {
    fontSize: 14,
    color: theme.colors.subtext,
  },
  
  invoiceAmount: {
    alignItems: 'flex-end',
  },
  
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  
  paidBadge: {
    backgroundColor: '#E8F5E8',
  },
  
  unpaidBadge: {
    backgroundColor: '#FFE8E8',
  },
  
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  
  paidText: {
    color: '#2E7D33',
  },
  
  unpaidText: {
    color: '#D32F2F',
  },
  
  invoiceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  dueDate: {
    fontSize: 12,
    color: theme.colors.subtext,
  },
});
