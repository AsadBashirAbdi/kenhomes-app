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
import { RouteProp, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { Booking } from '../hooks/useData';

type BookingDetailRouteProp = RouteProp<{ params: { booking: Booking } }, 'params'>;

export default function BookingDetailScreen() {
  const route = useRoute<BookingDetailRouteProp>();
  const { booking } = route.params;

  const handleBookSlot = (slot: string) => {
    Alert.alert(
      'Bekräfta bokning',
      `Vill du boka ${booking.resource} den ${slot}?`,
      [
        { text: 'Avbryt', style: 'cancel' },
        { text: 'Boka', onPress: () => Alert.alert('Bokad!', `${booking.resource} är nu bokad för ${slot}`) }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.resourceName}>{booking.resource}</Text>
          <Text style={styles.description}>{booking.description}</Text>
        </View>
        
        <View style={styles.slotsContainer}>
          <Text style={styles.sectionTitle}>Tillgängliga tider</Text>
          
          {booking.availableSlots.map((slot, index) => (
            <Pressable
              key={index}
              style={styles.slotItem}
              onPress={() => handleBookSlot(slot)}
            >
              <View style={styles.slotInfo}>
                <Text style={styles.slotDate}>{slot.split(' ')[0]}</Text>
                <Text style={styles.slotTime}>{slot.split(' ')[1]}</Text>
              </View>
              <Ionicons name="add-circle" size={24} color={theme.colors.accent} />
            </Pressable>
          ))}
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
  
  content: {
    flex: 1,
  },
  
  header: {
    backgroundColor: theme.colors.bg,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  
  resourceName: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  
  description: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    lineHeight: 24,
  },
  
  slotsContainer: {
    padding: theme.spacing.lg,
  },
  
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 16,
  },
  
  slotItem: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  
  slotInfo: {
    flex: 1,
  },
  
  slotDate: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 2,
  },
  
  slotTime: {
    fontSize: 14,
    color: theme.colors.subtext,
  },
});
