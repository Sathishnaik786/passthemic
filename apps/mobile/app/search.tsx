import React, { useMemo, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MOCK_ARTICLES, filterMockArticles } from '@passthemic/mock-data';
import { useAuth } from '../src/context/AuthContext';
import { StoryCard } from '../src/components/StoryCard';
import { COLORS } from '../src/theme/tokens';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TILE_GAP = 2;
const TILE_SIZE = (SCREEN_WIDTH - TILE_GAP * 2) / 3;

const TRENDING_TOPICS = ['Hyderabad', 'Telangana', 'Cinema', 'Tech', 'Podcast', 'Youth'];

export default function SearchScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { dict } = useAuth();
  const [q, setQ] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  const results = useMemo(
    () => (q.trim() ? filterMockArticles({ q: q.trim(), limit: 30 }) : []),
    [q]
  );

  const discoveryItems = useMemo(() => {
    const withImages = MOCK_ARTICLES.filter((a) => Boolean(a.featuredImage));
    const buckets = new Map<string, typeof withImages>();
    for (const item of withImages) {
      const key = item.contentType ?? 'ARTICLE';
      const list = buckets.get(key) ?? [];
      list.push(item);
      buckets.set(key, list);
    }
    // Shuffle each bucket once per session
    for (const list of buckets.values()) {
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    // Interleave round-robin across content types
    const mixed: typeof withImages = [];
    const seen = new Set<string>();
    let added = true;
    while (added) {
      added = false;
      for (const list of buckets.values()) {
        const next = list.shift();
        if (next && !seen.has(next.id)) {
          seen.add(next.id);
          mixed.push(next);
          added = true;
        }
      }
    }
    return mixed;
  }, []);

  const handleSelectTopic = (topic: string) => {
    setQ(topic);
    setRecentSearches((prev) =>
      [topic, ...prev.filter((t) => t !== topic)].slice(0, 6)
    );
  };

  return (
    <View style={styles.root}>
      {/* STICKY TOP SEARCH BAR */}
      <View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.iconBtn}
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={22} color={COLORS.purple} />
        </TouchableOpacity>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={COLORS.muted} />
          <TextInput
            style={styles.input}
            placeholder={dict.common.searchPlaceholder}
            placeholderTextColor={COLORS.muted}
            value={q}
            onChangeText={setQ}
            returnKeyType="search"
            onSubmitEditing={() => {
              if (q.trim()) handleSelectTopic(q.trim());
            }}
          />
          {q.length > 0 ? (
            <TouchableOpacity onPress={() => setQ('')} accessibilityLabel="Clear search">
              <Ionicons name="close-circle" size={18} color={COLORS.muted} />
            </TouchableOpacity>
          ) : null}
        </View>

        <TouchableOpacity
          onPress={() => router.push('/saved')}
          style={styles.iconBtn}
          accessibilityLabel="Saved stories"
        >
          <Ionicons name="bookmark-outline" size={20} color={COLORS.purple} />
        </TouchableOpacity>
      </View>

      {q.trim().length > 0 ? (
        <FlatList
          key="search-results"
          contentContainerStyle={{ gap: 12, padding: 16, paddingBottom: insets.bottom + 24 }}
          data={results}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <StoryCard item={item} />}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Ionicons name="search-outline" size={36} color={COLORS.muted} />
              <Text style={styles.emptyTitle}>No results for &ldquo;{q.trim()}&rdquo;</Text>
              <Text style={styles.emptySub}>Try another keyword, creator, or Telugu title.</Text>
            </View>
          }
        />
      ) : (
        <FlatList
          key="discovery-grid"
          data={discoveryItems}
          keyExtractor={(item) => item.id}
          numColumns={3}
          columnWrapperStyle={{ gap: TILE_GAP }}
          contentContainerStyle={{ gap: TILE_GAP, paddingBottom: insets.bottom + 24 }}
          ListHeaderComponent={
            <View style={styles.chipsWrap}>
              {recentSearches.length > 0 && (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.chipRow}
                >
                  {recentSearches.map((term) => (
                    <TouchableOpacity
                      key={`recent-${term}`}
                      style={styles.recentChip}
                      onPress={() => setQ(term)}
                    >
                      <Ionicons name="time-outline" size={13} color={COLORS.purple} />
                      <Text style={styles.recentChipText}>{term}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipRow}
              >
                {TRENDING_TOPICS.map((topic) => (
                  <TouchableOpacity
                    key={topic}
                    style={styles.topicChip}
                    onPress={() => handleSelectTopic(topic)}
                  >
                    <Text style={styles.topicChipText}>#{topic}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          }
          renderItem={({ item }) => {
            const isVideo = item.contentType === 'VIDEO';
            const isPodcast = item.contentType === 'PODCAST';
            return (
              <TouchableOpacity
                style={styles.tile}
                activeOpacity={0.85}
                onPress={() => router.push(`/article/${item.slug}`)}
                accessibilityLabel={item.title}
              >
                <Image
                  source={{ uri: item.featuredImage }}
                  style={styles.tileImage}
                  resizeMode="cover"
                />
                {(isVideo || isPodcast) && (
                  <View style={styles.mediaBadge}>
                    <Ionicons
                      name={isVideo ? 'play' : 'mic'}
                      size={12}
                      color={COLORS.white}
                    />
                  </View>
                )}
              </TouchableOpacity>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.ivory,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(40,16,57,0.08)',
  },
  iconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.ivory,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: COLORS.purple,
    padding: 0,
  },
  chipsWrap: {
    backgroundColor: COLORS.white,
    paddingVertical: 10,
    gap: 8,
    marginBottom: TILE_GAP,
  },
  chipRow: {
    paddingHorizontal: 12,
    gap: 8,
  },
  recentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.ivory,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  recentChipText: {
    fontSize: 12,
    color: COLORS.purple,
    fontWeight: '600',
  },
  topicChip: {
    backgroundColor: 'rgba(240,15,104,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  topicChipText: {
    fontSize: 12,
    color: COLORS.magenta,
    fontWeight: '700',
  },
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    backgroundColor: '#12081B',
    position: 'relative',
  },
  tileImage: {
    width: '100%',
    height: '100%',
  },
  mediaBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(40,16,57,0.78)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.purple,
  },
  emptySub: {
    fontSize: 13,
    color: COLORS.muted,
  },
});
