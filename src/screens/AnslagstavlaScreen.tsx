import React from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '../styles/colors';
import { Spacing, FontSizes, BorderRadius } from '../styles/dimensions';
import { AVY_MESSAGES } from '../utils/avyData';

export default function AnslagstavlaScreen() {
  const navigation = useNavigation();

  const handleMessagePress = (messageId: string) => {
    const message = AVY_MESSAGES.find(msg => msg.id === messageId);
    if (message) {
      navigation.navigate('MessageDetail' as never, { message } as never);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.messagesContainer}>
          {AVY_MESSAGES.map((message) => (
            <TouchableOpacity
              key={message.id}
              style={styles.messageCard}
              onPress={() => handleMessagePress(message.id)}
              activeOpacity={0.7}
            >
              <View style={styles.messageHeader}>
                <View style={styles.timeContainer}>
                  <Ionicons 
                    name="time-outline" 
                    size={16} 
                    color={Colors.textSecondary}
                  />
                  <Text style={styles.timeText}>{message.timeAgo}</Text>
                </View>
                
                <Ionicons 
                  name="chevron-forward" 
                  size={20} 
                  color={Colors.textSecondary}
                />
              </View>
              
              <Text style={styles.messageTitle}>{message.title}</Text>
              <Text style={styles.messageSubtitle}>{message.subtitle}</Text>
              
              <View style={styles.messageFooter}>
                <View style={styles.categoryTag}>
                  <Text style={styles.categoryText}>Meddelande</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
          
          {/* Placeholder for more messages */}
          <View style={styles.placeholderCard}>
            <Text style={styles.placeholderText}>
              Inga fler meddelanden att visa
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
  
  messagesContainer: {
    padding: Spacing.md,
  } as ViewStyle,
  
  messageCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  } as ViewStyle,
  
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  } as ViewStyle,
  
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  
  timeText: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    marginLeft: Spacing.xs,
  } as TextStyle,
  
  messageTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.xs,
  } as TextStyle,
  
  messageSubtitle: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  } as TextStyle,
  
  messageFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  } as ViewStyle,
  
  categoryTag: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  } as ViewStyle,
  
  categoryText: {
    fontSize: FontSizes.xs,
    color: Colors.primary,
    fontWeight: '500',
  } as TextStyle,
  
  placeholderCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.xl,
    alignItems: 'center',
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: Colors.textLight,
  } as ViewStyle,
  
  placeholderText: {
    fontSize: FontSizes.sm,
    color: Colors.textLight,
    textAlign: 'center',
  } as TextStyle,
  
  bottomSpacing: {
    height: Spacing.xl,
  } as ViewStyle,
});
