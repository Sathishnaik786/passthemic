import { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { apiRequest } from '../../src/lib/api';
import { useAuth } from '../../src/context/AuthContext';
import { StoryCard, type StoryCardItem } from '../../src/components/StoryCard';
import { COLORS } from '../../src/theme/tokens';

const CATEGORIES = [
  { key: 'ALL', label: 'Latest' },
  { key: 'HYDERABAD', label: 'Hyderabad' },
  { key: 'TELANGANA', label: 'Telangana' },
  { key: 'ANDHRA_PRADESH', label: 'Andhra Pradesh' },
];

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { language, setLanguage } = useAuth();
  const [items, setItems] = useState<StoryCardItem[]>([]);
  const [region, setRegion] = useState('ALL');
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    setRefreshing(true);
    const res = await apiRequest<StoryCardItem[]>(`/content?language=${language}&limit=20`);
    if (res.success && res.data) setItems(res.data);
    setRefreshing(false);
  }, [language]);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = region === 'ALL' ? items : items.filter((i) => i.region === region);
  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <View style={styles.root}>
      {/* FIXED TOP MASTHEAD & FILTERS */}
      <View style={[styles.fixedHeader, { paddingTop: insets.top + 8 }]}>
        <View style={styles.topBar}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Image
              source={require('../../assets/icons/icon_tile_128px.png')}
              style={{ width: 32, height: 32, borderRadius: 8 }}
              accessibilityLabel="PASS THE MIC Logo"
            />
            <View>
              <Text style={styles.brand}>
                PASS THE <Text style={{ color: COLORS.magenta }}>MIC</Text>
              </Text>
              <Text style={styles.tagline}>BEYOND THE HEADLINES</Text>
            </View>
          </View>
          <View style={styles.topActions}>
            <TouchableOpacity onPress={() => router.push('/search')} style={styles.iconBtn} accessibilityLabel="Search">
              <Ionicons name="search-outline" size={20} color={COLORS.purple} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/saved')} style={styles.iconBtn} accessibilityLabel="Saved Stories">
              <Ionicons name="bookmark-outline" size={20} color={COLORS.purple} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setLanguage(language === 'en' ? 'te' : 'en')}
              style={styles.langBtn}
              accessibilityLabel="Switch Language"
            >
              <Text style={styles.langText}>{language === 'en' ? 'తెలుగు' : 'EN'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pills}>
          {CATEGORIES.map((cat) => {
            const active = region === cat.key;
            return (
              <TouchableOpacity
                key={cat.key}
                onPress={() => setRegion(cat.key)}
                style={[styles.pill, active && styles.pillActive]}
              >
                <Text style={[styles.pillText, active && styles.pillTextActive]}>{cat.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* INDEPENDENTLY SCROLLABLE FEED */}
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.container}
        data={rest}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} tintColor={COLORS.magenta} />}
        ListHeaderComponent={
          lead ? (
            <View style={{ gap: 12 }}>
              <TouchableOpacity
                style={styles.leadCard}
                onPress={() => router.push(`/article/${lead.slug}`)}
                activeOpacity={0.9}
              >
                {lead.featuredImage ? (
                  <Image source={{ uri: lead.featuredImage }} style={styles.leadImage} resizeMode="cover" />
                ) : null}
                <View style={styles.leadBody}>
                  <Text style={styles.leadMeta}>
                    LEAD STORY · {lead.region.replace('_', ' ')}
                    {lead.readingTimeMinutes ? ` · ${lead.readingTimeMinutes} min` : ''}
                  </Text>
                  <Text style={styles.leadTitle}>{lead.title}</Text>
                </View>
              </TouchableOpacity>
              <Text style={styles.sectionHeading}>Latest Stories</Text>
            </View>
          ) : null
        }
        ListEmptyComponent={
          !lead ? (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>No stories available</Text>
            </View>
          ) : null
        }
        renderItem={({ item, index }) => (
          <StoryCard item={item} variant={index % 3 === 0 ? 'standard' : 'compact'} />
        )}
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
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brand: { color: COLORS.purple, fontSize: 21, fontWeight: '800', letterSpacing: -0.5 },
  tagline: { color: COLORS.muted, fontSize: 10, fontWeight: '700', letterSpacing: 1.2, marginTop: 1 },
  topActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  iconBtn: { padding: 7, borderRadius: 20, backgroundColor: COLORS.ivory, borderWidth: 1, borderColor: COLORS.border },
  langBtn: { borderRadius: 18, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: COLORS.purple },
  langText: { color: COLORS.white, fontSize: 12, fontWeight: '700' },
  pills: { gap: 8 },
  pill: { borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, backgroundColor: COLORS.ivory, borderWidth: 1, borderColor: COLORS.border },
  pillActive: { backgroundColor: COLORS.magenta, borderColor: COLORS.magenta },
  pillText: { color: COLORS.purple, fontSize: 12, fontWeight: '600' },
  pillTextActive: { color: COLORS.white },
  list: { flex: 1 },
  container: { padding: 16, gap: 12 },
  leadCard: { backgroundColor: COLORS.white, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.border },
  leadImage: { width: '100%', aspectRatio: 16 / 9, backgroundColor: COLORS.purple },
  leadBody: { padding: 14 },
  leadMeta: { color: COLORS.magenta, fontSize: 11, fontWeight: '700', letterSpacing: 0.8 },
  leadTitle: { color: COLORS.purple, fontSize: 20, fontWeight: '800', marginTop: 4, lineHeight: 26 },
  sectionHeading: { color: COLORS.purple, fontSize: 17, fontWeight: '800' },
  empty: { padding: 24, alignItems: 'center' },
  emptyTitle: { color: COLORS.purple, fontSize: 16, fontWeight: '700' },
});
