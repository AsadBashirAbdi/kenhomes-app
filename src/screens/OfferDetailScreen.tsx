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
import { useOffers } from '../hooks/useData';

type OfferDetailRouteProp = RouteProp<{ params: { offerId: number } }, 'params'>;

export default function OfferDetailScreen() {
  const route = useRoute<OfferDetailRouteProp>();
  const { offerId } = route.params;
  const offers = useOffers();
  
  const offer = offers.find(o => o.id === offerId);

  if (!offer) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loading}>Erbjudandet hittades inte</Text>
      </SafeAreaView>
    );
  }

  const handleGetOffer = () => {
    Alert.alert(
      'Ta del av erbjudandet',
      `Vill du läsa mer om ${offer.title}?`,
      [
        { text: 'Avbryt', style: 'cancel' },
        { text: 'Läs mer', onPress: () => Alert.alert('Webbsida', `Öppnar ${offer.link}`) }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          {offer.badge && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{offer.badge}</Text>
            </View>
          )}
          <Text style={styles.title}>{offer.title}</Text>
          <Text style={styles.subtitle}>{offer.subtitle}</Text>
          <Text style={styles.price}>{offer.price}</Text>
        </View>
        
        <View style={styles.descriptionContainer}>
          <Text style={styles.sectionTitle}>Om erbjudandet</Text>
          <Text style={styles.description}>{offer.description}</Text>
        </View>
        
        <View style={styles.featuresContainer}>
          <Text style={styles.sectionTitle}>Förmåner</Text>
          <View style={styles.feature}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.featureText}>Exklusivt för boende i fastigheten</Text>
          </View>
          <View style={styles.feature}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.featureText}>Ingen bindningstid</Text>
          </View>
          <View style={styles.feature}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.featureText}>Kundtjänst på svenska</Text>
          </View>
        </View>
        
        <View style={styles.actionContainer}>
          <Pressable style={styles.getOfferButton} onPress={handleGetOffer}>
            <Ionicons name="gift" size={20} color="white" />
            <Text style={styles.getOfferButtonText}>Ta del av erbjudandet</Text>
          </Pressable>
          
          <Text style={styles.disclaimer}>
            Genom att klicka på knappen ovan kommer du till erbjudandets webbsida.
          </Text>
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
  
  content: {
    flex: 1,
  },
  
  header: {
    backgroundColor: theme.colors.bg,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    alignItems: 'center',
    position: 'relative',
  },
  
  badge: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#FF4444',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  
  subtitle: {
    color: theme.colors.accent,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  
  price: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  
  descriptionContainer: {
    padding: theme.spacing.lg,
  },
  
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 12,
  },
  
  description: {
    fontSize: 16,
    color: theme.colors.text,
    lineHeight: 24,
  },
  
  featuresContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.lg,
  },
  
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  
  featureText: {
    fontSize: 14,
    color: theme.colors.text,
    flex: 1,
  },
  
  actionContainer: {
    padding: theme.spacing.lg,
  },
  
  getOfferButton: {
    backgroundColor: theme.colors.brand,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: theme.radius.md,
    marginBottom: 12,
  },
  
  getOfferButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  disclaimer: {
    fontSize: 12,
    color: theme.colors.subtext,
    textAlign: 'center',
    lineHeight: 16,
  },
});
