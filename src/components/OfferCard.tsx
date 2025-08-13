import React, { useState } from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';

type Props = {
  title: string;
  subtitle: string;
  badge?: string;
  price: string;
  onPress?: () => void;
};

export default function OfferCard({ title, subtitle, badge, price, onPress }: Props) {
  const [focused, setFocused] = useState(false);

  return (
    <Pressable
      accessible
      accessibilityRole="button"
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed, hovered }) => {
        const showOutline = pressed || hovered || focused;
        return [
          styles.container,
          {
            borderWidth: showOutline ? 3 : 0,
            borderColor: showOutline ? theme.colors.outline : 'transparent',
          }
        ];
      }}
    >
      <View style={styles.content}>
        {/* Badge */}
        {badge && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        )}
        
        {/* Icon */}
        <View style={styles.iconContainer}>
          <Ionicons name="gift-outline" size={24} color={theme.colors.accent} />
        </View>
        
        {/* Content */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
          <Text style={styles.price}>{price}</Text>
        </View>
        
        {/* Arrow */}
        <View style={styles.arrowContainer}>
          <Ionicons name="chevron-forward" size={16} color={theme.colors.subtext} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '48%',
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: theme.spacing.sm,
  },
  
  content: {
    padding: theme.spacing.md,
    position: 'relative',
  },
  
  badge: {
    position: 'absolute',
    top: -6,
    right: 8,
    backgroundColor: '#FF4444',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  
  textContainer: {
    flex: 1,
    marginBottom: 8,
  },
  
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 2,
  },
  
  subtitle: {
    fontSize: 12,
    color: theme.colors.subtext,
    marginBottom: 4,
  },
  
  price: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.brand,
  },
  
  arrowContainer: {
    position: 'absolute',
    bottom: 12,
    right: 12,
  },
});
