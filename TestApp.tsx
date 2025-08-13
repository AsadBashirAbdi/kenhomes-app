import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
} from 'react-native';
import FeatureCard from './src/components/FeatureCard';
import { theme } from './src/styles/theme';

// Logo component with fallback
function KenHomesLogo() {
  try {
    // Using the uploaded KENHOMES logo
    return (
      <Image
        source={require('./assets/branding/kenhomes_logo.png')}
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

export default function TestApp() {
  const handleFeaturePress = (featureName: string) => {
    switch (featureName) {
      case 'Anslagstavla':
        Alert.alert(
          '📢 Anslagstavla', 
          'Meddelanden från hyresvärden\n\n✅ Klickhantering fungerar!\n✅ KENHOMES interaktion aktiv\n✅ Röd ram vid tryck (#fd2d00)'
        );
        break;
      case 'Bokning':
        Alert.alert(
          '📅 Bokning', 
          'Boka gemensamma resurser\n\nHär kan du boka:\n• Tvättstuga\n• Gästlägenhet\n• Festlokal\n• Andra gemensamma utrymmen'
        );
        break;
      case 'Bibliotek':
        Alert.alert(
          '📚 Bibliotek', 
          'Dokument och filer\n\nTillgång till:\n• Hyreskontrakt\n• Regler och riktlinjer\n• Information\n• Viktiga dokument'
        );
        break;
      case 'Fakturor':
        Alert.alert(
          '💰 Fakturor', 
          'Se och betala fakturor\n\nHantera:\n• Hyror\n• El-räkningar\n• Andra avgifter\n• Direktbetalning i appen'
        );
        break;
    }
  };

  return (
    <View style={styles.container}>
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
      
      {/* Main Features */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <FeatureCard
          title="Anslagstavla"
          subtitle="Meddelanden från hyresvärden"
          iconName="notifications"
          onPress={() => handleFeaturePress('Anslagstavla')}
        />
        
        <FeatureCard
          title="Bokning"
          subtitle="Boka gemensamma resurser"
          iconName="calendar"
          onPress={() => handleFeaturePress('Bokning')}
        />
        
        <FeatureCard
          title="Bibliotek"
          subtitle="Dokument och filer"
          iconName="library"
          onPress={() => handleFeaturePress('Bibliotek')}
        />
        
        <FeatureCard
          title="Fakturor"
          subtitle="Se och betala fakturor"
          iconName="receipt"
          onPress={() => handleFeaturePress('Fakturor')}
          style={styles.highlightedCard}
        />
        
        {/* Demo Information */}
        <View style={styles.demoSection}>
          <Text style={styles.demoTitle}>🎯 KENHOMES Interaktion</Text>
          <Text style={styles.demoText}>
            • Tryck på korten för att se röd ram (#fd2d00){'\n'}
            • Fungerar på touch, hover och focus{'\n'}
            • Tillgänglighetsoptimerat{'\n'}
            • Baserat på AVY-app analys
          </Text>
          
          <View style={styles.brandingInfo}>
            <Text style={styles.brandingTitle}>🎨 KENHOMES Branding:</Text>
            <View style={styles.colorSwatch}>
              <View style={[styles.colorBox, { backgroundColor: theme.colors.brand }]} />
              <Text style={styles.colorText}>Primär: #1E3233</Text>
            </View>
            <View style={styles.colorSwatch}>
              <View style={[styles.colorBox, { backgroundColor: theme.colors.accent }]} />
              <Text style={styles.colorText}>Sekundär: #FFD700</Text>
            </View>
            <View style={styles.colorSwatch}>
              <View style={[styles.colorBox, { backgroundColor: theme.colors.outline }]} />
              <Text style={styles.colorText}>Interaktion: #fd2d00</Text>
            </View>
          </View>
        </View>
      </ScrollView>
      
      {/* Status Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>✅ KENHOMES PROTOTYP AKTIV</Text>
        <Text style={styles.footerSubtext}>
          ✅ Din KENHOMES-logotyp aktiv • Förbättrad interaktion
        </Text>
      </View>
    </View>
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
    paddingTop: 50,
    paddingBottom: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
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
    paddingBottom: 30,
    alignItems: 'center',
  },
  
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.accent,
    marginBottom: 5,
  },
  
  welcomeText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  
  content: {
    flex: 1,
    paddingTop: 20,
  },
  
  highlightedCard: {
    borderColor: theme.colors.accent,
    borderWidth: 2,
    backgroundColor: 'rgba(255, 215, 0, 0.05)',
  },
  
  demoSection: {
    backgroundColor: 'rgba(30, 50, 51, 0.05)',
    borderRadius: theme.radius.lg,
    padding: 20,
    margin: theme.spacing.md,
    marginTop: 20,
  },
  
  demoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 12,
  },
  
  demoText: {
    fontSize: 14,
    color: theme.colors.subtext,
    lineHeight: 20,
    marginBottom: 16,
  },
  
  brandingInfo: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 16,
  },
  
  brandingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 12,
  },
  
  colorSwatch: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  
  colorBox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  
  colorText: {
    fontSize: 14,
    color: theme.colors.subtext,
    fontFamily: 'monospace',
  },
  
  footer: {
    backgroundColor: theme.colors.bg,
    padding: 15,
    alignItems: 'center',
  },
  
  footerText: {
    color: theme.colors.accent,
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 2,
  },
  
  footerSubtext: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    textAlign: 'center',
  },
});