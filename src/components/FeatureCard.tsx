import React, { useState } from 'react';
import {
  Pressable,
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';

interface FeatureCardProps {
  title: string;
  subtitle?: string;
  iconName?: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
  style?: ViewStyle;
  wide?: boolean;
  left?: React.ReactNode;
  badge?: string;
}

export default function FeatureCard({
  title,
  subtitle,
  iconName,
  onPress,
  style,
  wide = false,
  left,
  badge
}: FeatureCardProps) {
  const [focused, setFocused] = useState(false);
  
  return (
    <Pressable
      accessible
      accessibilityRole="button"
      accessibilityLabel={`${title}${subtitle ? `, ${subtitle}` : ''}`}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed, hovered }) => {
        const showOutline = pressed || hovered || focused;
        return [
          styles.container,
          {
            flex: wide ? 1 : undefined,
            // KENHOMES Interaction Outline
            borderWidth: showOutline ? 3 : 0,
            borderColor: showOutline ? theme.colors.outline : 'transparent',
            // Subtle opacity feedback
            opacity: pressed ? 0.9 : 1,
          },
          style
        ];
      }}
    >
      <View style={styles.iconContainer}>
        {left ? (
          left
        ) : iconName ? (
          <Ionicons 
            name={iconName} 
            size={24} 
            color={theme.colors.accent}
          />
        ) : (
          <View style={styles.placeholder} />
        )}
        {badge && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        )}
      </View>
      
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && (
          <Text style={styles.subtitle}>{subtitle}</Text>
        )}
      </View>
      
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  } as ViewStyle,
  
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: theme.colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  } as ViewStyle,
  
  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#FF4444',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 18,
    alignItems: 'center',
  } as ViewStyle,
  
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  } as TextStyle,
  
  placeholder: {
    width: 24,
    height: 24,
    backgroundColor: theme.colors.accent,
    borderRadius: 4,
  } as ViewStyle,
  
  textContainer: {
    flex: 1,
  } as ViewStyle,
  
  title: {
    fontWeight: '800',
    fontSize: theme.fontSize.lg,
    color: theme.colors.text,
    marginBottom: 2,
  } as TextStyle,
  
  subtitle: {
    color: theme.colors.subtext,
    fontSize: theme.fontSize.sm,
    lineHeight: theme.fontSize.sm * 1.3,
  } as TextStyle,
  
  arrow: {
    fontSize: 20,
    color: '#9AA0A1',
    fontWeight: 'bold',
  } as TextStyle,
});