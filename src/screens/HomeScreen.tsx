import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import FeatureCard from '../components/FeatureCard';
import OfferCard from '../components/OfferCard';
import { theme } from '../styles/theme';
import { useOffers, useInvoices } from '../hooks/useData';

// Logo component with fallback
function KenHomesLogo() {
  try {
    // Using the uploaded KENHOMES logo
    return (
      <Image
        source={require('../../assets/branding/kenhomes_logo.png')}
        style={styles.logo}
        resizeMode="contain"
        onError={(e) => console.log("Error loading logo:", e.nativeEvent.error)}
      />
    );
  } catch (error) {
    // Fallback to emoji placeholder if logo fails to load
    console.log("Logo fallback:", error);
    return (
      <View style={styles.logoPlaceholder}>
        <Text style={styles.logoEmoji}>🏠</Text>
      </View>
    );
  }
}

export default function HomeScreen() {
  const navigation = useNavigation();
  const offers = useOffers();
  const invoices = useInvoices();

  // Calculate unpaid invoices for notification badge
  const unpaidInvoices = invoices.filter(invoice => invoice.status === 'unpaid');

  const handleFeaturePress = (feature: string) => {
    switch (feature) {
      case 'Anslagstavla':
        navigation.navigate('Anslagstavla' as never);
        break;
      case 'Bokning':
        navigation.navigate('Mer' as never, { screen: 'Bookings' } as never);
        break;
      case 'Bibliotek':
        navigation.navigate('Mer' as never, { screen: 'Library' } as never);
        break;
      case 'Fakturor':
        navigation.navigate('Fakturor' as never);
        break;
      case 'Community':
        navigation.navigate('Mer' as never, { screen: 'Community' } as never);
        break;
      case 'Mitt hem':
        navigation.navigate('Mer' as never, { screen: 'MyHome' } as never);
        break;
    }
  };

  const handleOfferPress = (offerId: number) => {
    navigation.navigate('OfferDetail' as never, { offerId } as never);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* KENHOMES Header with Logo */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <KenHomesLogo />
          <Text style={styles.headerTitle}>KenHomes</Text>
        </View>
        <Text style={styles.headerSubtitle}>Din boendeassistent</Text>
      </View>
      
      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeTitle}>Välkommen!</Text>
        <Text style={styles.welcomeText}>Vad vill du göra idag?</Text>
      </View>
      
      {/* Main Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Main Features Grid */}
        <View style={styles.featuresGrid}>
          <View style={styles.gridRow}>
            <FeatureCard
              title="Anslagstavla"
              subtitle="Meddelanden från hyresvärden"
              onPress={() => handleFeaturePress('Anslagstavla')}
              left={<Ionicons name="notifications" size={24} color={theme.colors.accent} />}
              wide={true}
            />
            <FeatureCard
              title="Bokning"
              subtitle="Boka gemensamma resurser"
              onPress={() => handleFeaturePress('Bokning')}
              left={<Ionicons name="calendar" size={24} color={theme.colors.accent} />}
              wide={true}
            />
          </View>
          
          <View style={styles.gridRow}>
            <FeatureCard
              title="Bibliotek"
              subtitle="Dokument och filer"
              onPress={() => handleFeaturePress('Bibliotek')}
              left={<Ionicons name="library" size={24} color={theme.colors.accent} />}
              wide={true}
            />
            <FeatureCard
              title="Fakturor"
              subtitle="Se och betala fakturor"
              onPress={() => handleFeaturePress('Fakturor')}
              left={<Ionicons name="receipt" size={24} color={theme.colors.accent} />}
              wide={true}
              badge={unpaidInvoices.length > 0 ? unpaidInvoices.length.toString() : undefined}
            />
          </View>
          
          <View style={styles.gridRow}>
            <FeatureCard
              title="Community"
              subtitle="Chatta med grannar"
              onPress={() => handleFeaturePress('Community')}
              left={<Ionicons name="people" size={24} color={theme.colors.accent} />}
              wide={true}
            />
            <FeatureCard
              title="Mitt hem"
              subtitle="Kontrakt och serviceärenden"
              onPress={() => handleFeaturePress('Mitt hem')}
              left={<Ionicons name="home" size={24} color={theme.colors.accent} />}
              wide={true}
            />
          </View>
        </View>

        {/* För ditt hem Section */}
        <View style={styles.offersSection}>
          <Text style={styles.sectionTitle}>För ditt hem</Text>
          <Text style={styles.sectionSubtitle}>Exklusiva erbjudanden för dig som bor här</Text>
          
          <View style={styles.offersGrid}>
            {offers.map((offer) => (
              <OfferCard
                key={offer.id}
                title={offer.title}
                subtitle={offer.subtitle}
                badge={offer.badge}
                price={offer.price}
                onPress={() => handleOfferPress(offer.id)}
              />
            ))}
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: 80 }} />
      </ScrollView>
      
      {/* Status Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>✅ KENHOMES PROTOTYP AKTIV</Text>
        <Text style={styles.footerSubtext}>
          ✅ Din KENHOMES-logotyp aktiv • Alla moduler implementerade
        </Text>
      </View>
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
  
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 6,
  },
  
  logo: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  
  logoPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  logoEmoji: {
    fontSize: 20,
  },
  
  headerTitle: {
    color: theme.colors.accent,
    fontSize: 28,
    fontWeight: '900',
  },
  
  headerSubtitle: {
    color: '#E7ECEC',
    fontSize: 16,
  },
  
  welcomeSection: {
    backgroundColor: theme.colors.bg,
    paddingHorizontal: 20,
    paddingBottom: 25,
    alignItems: 'center',
  },
  
  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.accent,
    marginBottom: 4,
  },
  
  welcomeText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  
  content: {
    flex: 1,
    paddingTop: 20,
  },
  
  featuresGrid: {
    paddingHorizontal: theme.spacing.md,
  },
  
  gridRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  
  offersSection: {
    marginTop: 30,
    paddingHorizontal: theme.spacing.md,
  },
  
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  
  sectionSubtitle: {
    fontSize: 14,
    color: theme.colors.subtext,
    marginBottom: 20,
  },
  
  offersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  
  footer: {
    backgroundColor: theme.colors.bg,
    padding: 12,
    alignItems: 'center',
  },
  
  footerText: {
    color: theme.colors.accent,
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 2,
  },
  
  footerSubtext: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 10,
    textAlign: 'center',
  },
});