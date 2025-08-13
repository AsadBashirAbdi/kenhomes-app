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
import { useLibrary, LibraryItem } from '../hooks/useData';

function LibraryItemComponent({ item, onPress }: { item: LibraryItem; onPress: () => void }) {
  const getFileIcon = (name: string) => {
    if (name.includes('.pdf')) return 'document-text';
    if (name.includes('.docx')) return 'document';
    if (name.includes('.xlsx')) return 'grid';
    return 'document-outline';
  };

  return (
    <Pressable style={styles.libraryItem} onPress={onPress}>
      <View style={styles.itemIcon}>
        <Ionicons 
          name={getFileIcon(item.name) as any} 
          size={24} 
          color={theme.colors.accent} 
        />
      </View>
      
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemCategory}>{item.category}</Text>
        <View style={styles.itemMeta}>
          <Text style={styles.itemSize}>{item.size}</Text>
          <Text style={styles.itemDate}>{item.date}</Text>
        </View>
      </View>
      
      <Ionicons name="download-outline" size={20} color={theme.colors.subtext} />
    </Pressable>
  );
}

export default function LibraryScreen() {
  const library = useLibrary();

  const handleItemPress = (item: LibraryItem) => {
    Alert.alert(
      'Ladda ner dokument',
      `Vill du ladda ner ${item.name}?`,
      [
        { text: 'Avbryt', style: 'cancel' },
        { text: 'Ladda ner', onPress: () => Alert.alert('Nedladdning', `${item.name} laddas ner...`) }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bibliotek</Text>
        <Text style={styles.headerSubtitle}>Dokument och filer</Text>
      </View>
      
      <FlatList
        data={library}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <LibraryItemComponent
            item={item}
            onPress={() => handleItemPress(item)}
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
  
  libraryItem: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  
  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  
  itemInfo: {
    flex: 1,
  },
  
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 2,
  },
  
  itemCategory: {
    fontSize: 12,
    color: theme.colors.accent,
    marginBottom: 4,
  },
  
  itemMeta: {
    flexDirection: 'row',
    gap: 8,
  },
  
  itemSize: {
    fontSize: 11,
    color: theme.colors.subtext,
  },
  
  itemDate: {
    fontSize: 11,
    color: theme.colors.subtext,
  },
});
