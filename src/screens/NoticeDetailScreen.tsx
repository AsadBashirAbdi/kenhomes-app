import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { theme } from '../styles/theme';
import { Notice } from '../hooks/useData';

type NoticeDetailRouteProp = RouteProp<{ params: { notice: Notice } }, 'params'>;

export default function NoticeDetailScreen() {
  const route = useRoute<NoticeDetailRouteProp>();
  const { notice } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.date}>{notice.date}</Text>
          <Text style={styles.title}>{notice.title}</Text>
        </View>
        
        <View style={styles.messageContainer}>
          <Text style={styles.message}>{notice.message}</Text>
        </View>
        
        {notice.image && (
          <View style={styles.imageContainer}>
            <Text style={styles.imagePlaceholder}>📸 Bifogad bild</Text>
            <Text style={styles.imageUrl}>{notice.image}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  
  content: {
    flex: 1,
  },
  
  header: {
    backgroundColor: theme.colors.bg,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  
  date: {
    color: theme.colors.accent,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 30,
  },
  
  messageContainer: {
    padding: theme.spacing.lg,
  },
  
  message: {
    fontSize: 16,
    color: theme.colors.text,
    lineHeight: 24,
  },
  
  imageContainer: {
    margin: theme.spacing.lg,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
  },
  
  imagePlaceholder: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  
  imageUrl: {
    fontSize: 12,
    color: theme.colors.subtext,
    fontFamily: 'monospace',
  },
});
