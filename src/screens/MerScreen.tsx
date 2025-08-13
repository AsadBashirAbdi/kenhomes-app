import React from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '../styles/colors';
import { Spacing, FontSizes, BorderRadius } from '../styles/dimensions';

interface MenuItemProps {
  title: string;
  subtitle?: string;
  iconName: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  showChevron?: boolean;
}

function MenuItem({ title, subtitle, iconName, onPress, showChevron = true }: MenuItemProps) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.menuIconContainer}>
        <Ionicons name={iconName} size={24} color={Colors.primary} />
      </View>
      
      <View style={styles.menuTextContainer}>
        <Text style={styles.menuTitle}>{title}</Text>
        {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
      </View>
      
      {showChevron && (
        <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
      )}
    </TouchableOpacity>
  );
}

export default function MerScreen() {
  const handleMenuPress = (action: string) => {
    switch (action) {
      case 'profile':
        Alert.alert('Profil', 'Profilinställningar kommer snart!');
        break;
      case 'notifications':
        Alert.alert('Notifikationer', 'Notifikationsinställningar kommer snart!');
        break;
      case 'support':
        Alert.alert('Support', 'Kontakta oss på: support@kenhomes.se');
        break;
      case 'about':
        Alert.alert(
          'Om KenHomes',
          'KenHomes v1.0.0\nDin digitala boendeassistent\n\nBaserat på AVY-app struktur'
        );
        break;
      default:
        Alert.alert('Information', 'Denna funktion är under utveckling.');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerCard}>
          <View style={styles.logoContainer}>
            <Ionicons name="home" size={48} color={Colors.secondary} />
          </View>
          <Text style={styles.appName}>KenHomes</Text>
          <Text style={styles.appTagline}>Din boendeassistent</Text>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Konto</Text>
          <View style={styles.menuContainer}>
            <MenuItem
              title="Min profil"
              subtitle="Personlig information och inställningar"
              iconName="person-outline"
              onPress={() => handleMenuPress('profile')}
            />
            <MenuItem
              title="Notifikationer"
              subtitle="Hantera meddelanden och påminnelser"
              iconName="notifications-outline"
              onPress={() => handleMenuPress('notifications')}
            />
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.menuContainer}>
            <MenuItem
              title="Hjälp & Support"
              subtitle="Få hjälp med appen och ditt boende"
              iconName="help-circle-outline"
              onPress={() => handleMenuPress('support')}
            />
            <MenuItem
              title="Om KenHomes"
              subtitle="Version och information"
              iconName="information-circle-outline"
              onPress={() => handleMenuPress('about')}
            />
          </View>
        </View>
        
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            Utvecklad med inspiration från AVY-appen
          </Text>
          <Text style={styles.versionText}>Version 1.0.0</Text>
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
  
  headerCard: {
    backgroundColor: Colors.primary,
    margin: Spacing.md,
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  } as ViewStyle,
  
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  } as ViewStyle,
  
  appName: {
    fontSize: FontSizes.title,
    fontWeight: 'bold',
    color: Colors.secondary,
    marginBottom: Spacing.xs,
  } as TextStyle,
  
  appTagline: {
    fontSize: FontSizes.md,
    color: 'rgba(255, 255, 255, 0.9)',
  } as TextStyle,
  
  section: {
    marginVertical: Spacing.sm,
  } as ViewStyle,
  
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  } as TextStyle,
  
  menuContainer: {
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
  } as ViewStyle,
  
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.background,
  } as ViewStyle,
  
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  } as ViewStyle,
  
  menuTextContainer: {
    flex: 1,
  } as ViewStyle,
  
  menuTitle: {
    fontSize: FontSizes.md,
    fontWeight: '500',
    color: Colors.text,
    marginBottom: 2,
  } as TextStyle,
  
  menuSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  } as TextStyle,
  
  footerContainer: {
    alignItems: 'center',
    padding: Spacing.xl,
  } as ViewStyle,
  
  footerText: {
    fontSize: FontSizes.sm,
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  } as TextStyle,
  
  versionText: {
    fontSize: FontSizes.xs,
    color: Colors.textLight,
  } as TextStyle,
  
  bottomSpacing: {
    height: Spacing.xl,
  } as ViewStyle,
});
