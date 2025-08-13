import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import FeatureCard from '../components/FeatureCard';
import { theme } from '../styles/theme';

export default function MoreScreen() {
  const navigation = useNavigation();

  const handleFeaturePress = (feature: string) => {
    switch (feature) {
      case 'Bokning':
        navigation.navigate('Bookings' as never);
        break;
      case 'Bibliotek':
        navigation.navigate('Library' as never);
        break;
      case 'Community':
        navigation.navigate('Community' as never);
        break;
      case 'Mitt hem':
        navigation.navigate('MyHome' as never);
        break;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mer</Text>
        <Text style={styles.headerSubtitle}>Alla moduler och funktioner</Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <FeatureCard
          title="Bokning"
          subtitle="Boka gemensamma resurser"
          onPress={() => handleFeaturePress('Bokning')}
          left={<Ionicons name="calendar" size={24} color={theme.colors.accent} />}
        />
        
        <FeatureCard
          title="Bibliotek"
          subtitle="Dokument och filer"
          onPress={() => handleFeaturePress('Bibliotek')}
          left={<Ionicons name="library" size={24} color={theme.colors.accent} />}
        />
        
        <FeatureCard
          title="Community"
          subtitle="Chatta med grannar"
          onPress={() => handleFeaturePress('Community')}
          left={<Ionicons name="people" size={24} color={theme.colors.accent} />}
        />
        
        <FeatureCard
          title="Mitt hem"
          subtitle="Kontrakt och serviceärenden"
          onPress={() => handleFeaturePress('Mitt hem')}
          left={<Ionicons name="home" size={24} color={theme.colors.accent} />}
        />
        
        {/* App Info Section */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>App Information</Text>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              KENHOMES v1.0.0{'\n'}
              Baserad på AVY Boende-appen{'\n'}
              Alla moduler implementerade med React Native & Expo
            </Text>
          </View>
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
    paddingTop: 20,
  },
  
  infoSection: {
    marginTop: 30,
    paddingHorizontal: theme.spacing.md,
  },
  
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 12,
  },
  
  infoCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: 20,
  },
  
  infoText: {
    fontSize: 14,
    color: theme.colors.subtext,
    lineHeight: 20,
  },
});
