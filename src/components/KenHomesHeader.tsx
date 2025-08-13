import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../styles/colors';
import { Spacing, FontSizes } from '../styles/dimensions';

interface KenHomesHeaderProps {
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
}

export default function KenHomesHeader({ 
  title = 'KenHomes', 
  subtitle = 'Din boendeassistent',
  showLogo = true 
}: KenHomesHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {showLogo && (
          <View style={styles.logoContainer}>
            <Ionicons 
              name="home" 
              size={32} 
              color={Colors.secondary}
            />
          </View>
        )}
        
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          {subtitle && (
            <Text style={styles.subtitle}>{subtitle}</Text>
          )}
        </View>
      </View>
      
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeText}>Välkommen!</Text>
        <Text style={styles.questionText}>Vad vill du göra idag?</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
    paddingHorizontal: Spacing.md,
  } as ViewStyle,
  
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  } as ViewStyle,
  
  logoContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  } as ViewStyle,
  
  textContainer: {
    flex: 1,
  } as ViewStyle,
  
  title: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.secondary,
    marginBottom: 2,
  } as TextStyle,
  
  subtitle: {
    fontSize: FontSizes.sm,
    color: 'rgba(255, 215, 0, 0.8)',
  } as TextStyle,
  
  welcomeContainer: {
    alignItems: 'center',
  } as ViewStyle,
  
  welcomeText: {
    fontSize: FontSizes.title,
    fontWeight: 'bold',
    color: Colors.secondary,
    marginBottom: Spacing.xs,
    textAlign: 'center',
  } as TextStyle,
  
  questionText: {
    fontSize: FontSizes.md,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  } as TextStyle,
});
