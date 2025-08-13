import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { useCommunity, CommunityPost } from '../hooks/useData';

function PostItem({ post }: { post: CommunityPost }) {
  const handleReply = () => {
    Alert.alert('Svara', `Svara på ${post.author}s inlägg?`, [
      { text: 'Avbryt', style: 'cancel' },
      { text: 'Svara', onPress: () => Alert.alert('Svar skickat!', 'Ditt svar har skickats.') }
    ]);
  };

  return (
    <View style={styles.postItem}>
      <View style={styles.postHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{post.avatar}</Text>
        </View>
        <View style={styles.postInfo}>
          <Text style={styles.authorName}>{post.author}</Text>
          <Text style={styles.postTime}>{post.date} {post.time}</Text>
        </View>
      </View>
      
      <Text style={styles.postMessage}>{post.message}</Text>
      
      <View style={styles.postFooter}>
        <Pressable style={styles.replyButton} onPress={handleReply}>
          <Ionicons name="chatbubble-outline" size={16} color={theme.colors.subtext} />
          <Text style={styles.replyText}>{post.replies} svar</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function CommunityScreen() {
  const community = useCommunity();

  const handleNewPost = () => {
    Alert.alert(
      'Nytt inlägg',
      'Vad vill du dela med grannarna?',
      [
        { text: 'Avbryt', style: 'cancel' },
        { text: 'Skriv inlägg', onPress: () => Alert.alert('Inlägg skapat!', 'Ditt inlägg har publicerats.') }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Community</Text>
        <Text style={styles.headerSubtitle}>Chatta med dina grannar</Text>
      </View>
      
      <FlatList
        data={community}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <PostItem post={item} />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
      
      <Pressable style={styles.fab} onPress={handleNewPost}>
        <Ionicons name="add" size={24} color="white" />
      </Pressable>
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
  
  listContainer: {
    padding: theme.spacing.md,
    paddingBottom: 80,
  },
  
  postItem: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  
  avatarText: {
    color: theme.colors.accent,
    fontSize: 14,
    fontWeight: 'bold',
  },
  
  postInfo: {
    flex: 1,
  },
  
  authorName: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 2,
  },
  
  postTime: {
    fontSize: 12,
    color: theme.colors.subtext,
  },
  
  postMessage: {
    fontSize: 14,
    color: theme.colors.text,
    lineHeight: 20,
    marginBottom: 12,
  },
  
  postFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  replyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  
  replyText: {
    fontSize: 12,
    color: theme.colors.subtext,
  },
  
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
