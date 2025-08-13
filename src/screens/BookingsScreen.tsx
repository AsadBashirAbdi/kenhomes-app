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
import { useBookings, Booking } from '../hooks/useData';

function BookingItem({ booking, onPress }: { booking: Booking; onPress: () => void }) {
  return (
    <Pressable style={styles.bookingItem} onPress={onPress}>
      <View style={styles.bookingHeader}>
        <Text style={styles.bookingTitle}>{booking.resource}</Text>
        <Ionicons name="chevron-forward" size={16} color={theme.colors.subtext} />
      </View>
      <Text style={styles.bookingDescription}>{booking.description}</Text>
      <Text style={styles.availableSlots}>
        {booking.availableSlots.length} tillgängliga tider
      </Text>
    </Pressable>
  );
}

export default function BookingsScreen() {
  const navigation = useNavigation();
  const bookings = useBookings();

  const handleBookingPress = (booking: Booking) => {
    navigation.navigate('BookingDetail' as never, { booking } as never);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bokning</Text>
        <Text style={styles.headerSubtitle}>Boka gemensamma resurser</Text>
      </View>
      
      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <BookingItem
            booking={item}
            onPress={() => handleBookingPress(item)}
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
  
  bookingItem: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  
  bookingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  
  bookingDescription: {
    fontSize: 14,
    color: theme.colors.subtext,
    marginBottom: 8,
  },
  
  availableSlots: {
    fontSize: 12,
    color: theme.colors.accent,
    fontWeight: '600',
  },
});
