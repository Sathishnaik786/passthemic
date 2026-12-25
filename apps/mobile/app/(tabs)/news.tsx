import { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, RefreshControl, TextInput, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { apiRequest } from '../../src/lib/api';
import { useAuth } from '../../src/context/AuthContext';
import { StoryCard, type StoryCardItem } from '../../src/components/StoryCard';
import { COLORS } from '../../src/theme/tokens';

const REGIONS = ['ALL', 'HYDERABAD', 'TELANGANA', 'ANDHRA_PRADESH'];

export default function NewsScreen() {
  const insets = useSafeAreaInsets();
  const { language } = useAuth();
  const [items, setItems] = useState<StoryCardItem[]>([]);
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('ALL');
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    setRefreshing(true);
    const res = await apiRequest<StoryCardItem[]>(`/content?contentType=NEWS&language=${language}&limit=20`);
    if (res.success && res.data) setItems(res.data);
    setRefreshing(false);
  }, [language]);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = items.filter((item) => {
    if (region !== 'ALL' && item.region !== region) return false;
    if (query.trim() && !item.title.toLowerCase().includes(query.trim().toLowerCase())) return false;
    return true;
  });

  return (
    <View style={styles.root}>
      {/* FIXED NEWSROOM HEADER & FILTERS */}
      <View style={[styles.fixedHeader, { paddingTop: insets.top + 8 }]}>
        <Text style={styles.heading}>Regional News</Text>
        <TextInput
          style={styles.search}
          placeholder="Filter news..."
          value={query}
          onChangeText={setQuery}
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {REGIONS.map((r) => {
            const active = region === r;
            return (
              <TouchableOpacity
                key={r}
                onPress={() => setRegion(r)}
                style={[styles.pill, active && styles.pillActive]}
              >
                <Text style={[styles.pillText, active && styles.pillTextActive]}>
                  {r === 'ALL' ? 'All Regions' : r.replace('_', ' ')}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* INDEPENDENTLY SCROLLABLE NEWS LIST */}
      <FlatList
        style={styles.list}
        contentContainerStyle={{ padding: 16, gap: 14 }}
        data={filtered}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} tintColor={COLORS.magenta} />}
        ListEmptyComponent={
          <View style={{ padding: 24, alignItems: 'center' }}>
            <Text style={{ color: COLORS.purple, fontWeight: '700' }}>No news stories match your filter.</Text>
          </View>
        }
        renderItem={({ item }) => <StoryCard item={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.ivory },
  fixedHeader: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 10,
  },
  heading: { color: COLORS.purple, fontSize: 22, fontWeight: '800' },
  search: {
    backgroundColor: COLORS.ivory,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pill: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: COLORS.ivory,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pillActive: { backgroundColor: COLORS.magenta, borderColor: COLORS.magenta },
  pillText: { color: COLORS.purple, fontSize: 12, fontWeight: '600' },
  pillTextActive: { color: COLORS.white },
  list: { flex: 1 },
});
