import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_ARTICLES } from '@passthemic/mock-data';
import { useAuth } from '../src/context/AuthContext';
import { StoryCard } from '../src/components/StoryCard';
import { COLORS } from '../src/theme/tokens';

export default function SavedScreen() {
  const router = useRouter();
  const { bookmarks, dict } = useAuth();
  const savedItems = MOCK_ARTICLES.filter((a) => bookmarks.includes(a.id));

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.container}
      data={savedItems}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={<Text style={styles.title}>{dict.common.savedStories}</Text>}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Ionicons name="bookmark-outline" size={44} color={COLORS.magenta} />
          <Text style={styles.emptyTitle}>{dict.saved.emptyTitle}</Text>
          <Text style={styles.sub}>{dict.saved.emptySubtitle}</Text>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => router.push('/(tabs)/news')}
          >
            <Text style={styles.btnText}>{dict.saved.browseStories}</Text>
          </TouchableOpacity>
        </View>
      }
      renderItem={({ item }) => <StoryCard item={item} />}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: COLORS.ivory },
  container: { padding: 16, gap: 12, flexGrow: 1 },
  title: { color: COLORS.purple, fontSize: 22, fontWeight: '700', marginBottom: 4 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 48, paddingHorizontal: 24 },
  emptyTitle: { color: COLORS.purple, fontSize: 18, fontWeight: '700', marginTop: 12 },
  sub: { color: COLORS.muted, fontSize: 14, textAlign: 'center', marginTop: 6, lineHeight: 20 },
  btn: { backgroundColor: COLORS.magenta, borderRadius: 24, paddingHorizontal: 24, paddingVertical: 12, marginTop: 20 },
  btnText: { color: COLORS.white, fontSize: 14, fontWeight: '700' },
});
