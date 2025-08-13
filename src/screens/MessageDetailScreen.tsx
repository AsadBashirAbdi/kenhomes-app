import React from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '../styles/colors';
import { Spacing, FontSizes, BorderRadius } from '../styles/dimensions';

interface MessageDetailParams {
  message: {
    id: string;
    title: string;
    subtitle: string;
    timeAgo: string;
    content: string;
  };
}

export default function MessageDetailScreen() {
  const route = useRoute();
  const { message } = (route.params as MessageDetailParams) || {};

  if (!message) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Meddelandet kunde inte laddas</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.timeContainer}>
            <Ionicons 
              name="time-outline" 
              size={18} 
              color={Colors.textSecondary}
            />
            <Text style={styles.timeText}>{message.timeAgo}</Text>
          </View>
          
          <Text style={styles.title}>{message.title}</Text>
          <Text style={styles.subtitle}>{message.subtitle}</Text>
        </View>
        
        <View style={styles.contentContainer}>
          <Text style={styles.contentText}>{message.content}</Text>
          
          <View style={styles.infoBox}>
            <Ionicons 
              name="information-circle" 
              size={24} 
              color={Colors.info}
            />
            <Text style={styles.infoText}>
              Detta meddelande kommer från KenHomes administration. 
              Kontakta oss om du har frågor.
            </Text>
          </View>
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
  
  header: {
    padding: Spacing.md,
    backgroundColor: Colors.surface,
  } as ViewStyle,
  
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  } as ViewStyle,
  
  timeText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginLeft: Spacing.xs,
  } as TextStyle,
  
  title: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: Spacing.xs,
  } as TextStyle,
  
  subtitle: {
    fontSize: FontSizes.lg,
    color: Colors.textSecondary,
  } as TextStyle,
  
  contentContainer: {
    padding: Spacing.md,
  } as ViewStyle,
  
  contentText: {
    fontSize: FontSizes.md,
    color: Colors.text,
    lineHeight: FontSizes.md * 1.5,
    marginBottom: Spacing.lg,
  } as TextStyle,
  
  infoBox: {
    backgroundColor: Colors.secondaryLight,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
  } as ViewStyle,
  
  infoText: {
    fontSize: FontSizes.sm,
    color: Colors.text,
    marginLeft: Spacing.sm,
    flex: 1,
    lineHeight: FontSizes.sm * 1.4,
  } as TextStyle,
  
  errorText: {
    fontSize: FontSizes.md,
    color: Colors.error,
    textAlign: 'center',
    marginTop: Spacing.xl,
  } as TextStyle,
  
  bottomSpacing: {
    height: Spacing.xl,
  } as ViewStyle,
});
