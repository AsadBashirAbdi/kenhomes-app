import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { useMyHome } from '../hooks/useData';

export default function MyHomeScreen() {
  const myHome = useMyHome();

  if (!myHome) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loading}>Laddar...</Text>
      </SafeAreaView>
    );
  }

  const handleContactPress = () => {
    Alert.alert(
      'Kontakta fastighetsförvaltaren',
      `${myHome.contact.propertyManager}\n${myHome.contact.phone}\n${myHome.contact.email}`,
      [
        { text: 'Ring', onPress: () => Alert.alert('Ringer...', myHome.contact.phone) },
        { text: 'E-post', onPress: () => Alert.alert('E-post...', myHome.contact.email) },
        { text: 'Avbryt', style: 'cancel' }
      ]
    );
  };

  const handleServicePress = (serviceId: number) => {
    const service = myHome.services.find(s => s.id === serviceId);
    if (service) {
      Alert.alert(
        service.title,
        `Status: ${service.status}\nPrioritet: ${service.priority}\nRapporterat: ${service.date}\n\n${service.description}`
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mitt hem</Text>
        <Text style={styles.headerSubtitle}>Lägenhet {myHome.apartmentNumber}</Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Contract Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Kontraktsinformation</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Lägenhet:</Text>
              <Text style={styles.infoValue}>{myHome.apartmentNumber}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Adress:</Text>
              <Text style={styles.infoValue}>{myHome.address}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Hyresgäst:</Text>
              <Text style={styles.infoValue}>{myHome.tenantName}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Kontraktsperiod:</Text>
              <Text style={styles.infoValue}>{myHome.contractStart} - {myHome.contractEnd}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Månadshyra:</Text>
              <Text style={styles.infoValue}>{myHome.rentAmount.toLocaleString()} kr</Text>
            </View>
          </View>
        </View>

        {/* Additional Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Övrig information</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Parkeringsplats:</Text>
              <Text style={styles.infoValue}>{myHome.parkingSpot}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Förråd:</Text>
              <Text style={styles.infoValue}>{myHome.storageRoom}</Text>
            </View>
          </View>
        </View>
        
        {/* Services */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Serviceärenden</Text>
          {myHome.services.map((service) => (
            <Pressable
              key={service.id}
              style={styles.serviceItem}
              onPress={() => handleServicePress(service.id)}
            >
              <View style={styles.serviceHeader}>
                <Text style={styles.serviceTitle}>{service.title}</Text>
                <View style={[
                  styles.statusBadge,
                  service.status === 'Avslutad' ? styles.completedBadge :
                  service.status === 'Under behandling' ? styles.activeBadge : styles.plannedBadge
                ]}>
                  <Text style={[
                    styles.statusText,
                    service.status === 'Avslutad' ? styles.completedText :
                    service.status === 'Under behandling' ? styles.activeText : styles.plannedText
                  ]}>
                    {service.status}
                  </Text>
                </View>
              </View>
              <Text style={styles.serviceDescription}>{service.description}</Text>
              <Text style={styles.serviceDate}>{service.date} • Prioritet: {service.priority}</Text>
            </Pressable>
          ))}
        </View>
        
        {/* Contact */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Kontakt</Text>
          <Pressable style={styles.contactCard} onPress={handleContactPress}>
            <View style={styles.contactIcon}>
              <Ionicons name="call" size={24} color={theme.colors.accent} />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>{myHome.contact.propertyManager}</Text>
              <Text style={styles.contactPhone}>{myHome.contact.phone}</Text>
              <Text style={styles.contactEmail}>{myHome.contact.email}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={theme.colors.subtext} />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  
  loading: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: theme.colors.subtext,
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
  
  content: {
    flex: 1,
    padding: theme.spacing.md,
  },
  
  section: {
    marginBottom: 24,
  },
  
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 12,
  },
  
  infoCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
  },
  
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  
  infoLabel: {
    fontSize: 14,
    color: theme.colors.subtext,
  },
  
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    textAlign: 'right',
    flex: 1,
    marginLeft: 8,
  },
  
  serviceItem: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  
  serviceTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    flex: 1,
    marginRight: 8,
  },
  
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  
  completedBadge: { backgroundColor: '#E8F5E8' },
  activeBadge: { backgroundColor: '#FFF3E0' },
  plannedBadge: { backgroundColor: '#E3F2FD' },
  
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  
  completedText: { color: '#2E7D33' },
  activeText: { color: '#F57C00' },
  plannedText: { color: '#1976D2' },
  
  serviceDescription: {
    fontSize: 12,
    color: theme.colors.subtext,
    marginBottom: 4,
  },
  
  serviceDate: {
    fontSize: 11,
    color: theme.colors.subtext,
  },
  
  contactCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  
  contactInfo: {
    flex: 1,
  },
  
  contactTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 2,
  },
  
  contactPhone: {
    fontSize: 12,
    color: theme.colors.subtext,
    marginBottom: 1,
  },
  
  contactEmail: {
    fontSize: 12,
    color: theme.colors.subtext,
  },
});
