import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { useNotices, Notice } from '../hooks/useData';

function NoticeItem({ notice, onPress }: { notice: Notice; onPress: () => void }) {
  return (
    <Pressable style={styles.noticeItem} onPress={onPress}>
      <View style={styles.noticeHeader}>
        <Text style={styles.noticeTitle}>{notice.title}</Text>
        <Text style={styles.noticeDate}>{notice.date}</Text>
      </View>
      <Text style={styles.noticeMessage} numberOfLines={2}>
        {notice.message}
      </Text>
      <View style={styles.noticeFooter}>
        <Ionicons name="chevron-forward" size={16} color={theme.colors.subtext} />
      </View>
    </Pressable>
  );
}

export default function NoticesScreen() {
  const navigation = useNavigation();
  const notices = useNotices();

  const handleNoticePress = (notice: Notice) => {
    navigation.navigate('NoticeDetail' as never, { notice } as never);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Anslagstavla</Text>
        <Text style={styles.headerSubtitle}>Meddelanden från hyresvärden</Text>
      </View>
      
      <FlatList
        data={notices}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <NoticeItem
            notice={item}
            onPress={() => handleNoticePress(item)}
          />
        )}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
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
  },
  
  noticeItem: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  
  noticeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  
  noticeTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginRight: 12,
  },
  
  noticeDate: {
    fontSize: 12,
    color: theme.colors.subtext,
  },
  
  noticeMessage: {
    fontSize: 14,
    color: theme.colors.subtext,
    lineHeight: 20,
    marginBottom: 8,
  },
  
  noticeFooter: {
    alignItems: 'flex-end',
  },
});
