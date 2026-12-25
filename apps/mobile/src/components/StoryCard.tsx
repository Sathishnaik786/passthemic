import { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { translateText } from '../services/i18n/translation.service';
import { COLORS } from '../theme/tokens';
import { EngagementBar } from './EngagementBar';

export interface StoryCardItem {
  id: string;
  slug: string;
  title: string;
  titleTe?: string | null;
  summary?: string | null;
  region: string;
  contentType?: string;
  readingTimeMinutes?: number;
  featuredImage?: string;
}

export function StoryCard({
  item,
  variant = 'standard',
}: {
  item: StoryCardItem;
  variant?: 'standard' | 'compact';
}) {
  const router = useRouter();
  const { language } = useAuth();
  const [translatedTitle, setTranslatedTitle] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (language === 'te') {
      if (item.titleTe) {
        setTranslatedTitle(item.titleTe);
      } else {
        translateText(item.title, 'te', 'en').then((res) => {
          if (!cancelled) setTranslatedTitle(res.translatedText);
        });
      }
    } else {
      setTranslatedTitle(null);
    }
    return () => {
      cancelled = true;
    };
  }, [item.title, item.titleTe, language]);

  const displayTitle = language === 'te' && translatedTitle ? translatedTitle : item.title;
  const isAudiovisual = item.contentType === 'VIDEO' || item.contentType === 'PODCAST';

  const metaText = isAudiovisual
    ? `${item.contentType} · ${item.region.replace('_', ' ')}`
    : `${item.region.replace('_', ' ')}${item.readingTimeMinutes ? ` · ${item.readingTimeMinutes} min read` : ''}`;

  if (variant === 'compact') {
    return (
      <TouchableOpacity
        style={styles.compactCard}
        onPress={() => router.push(`/article/${item.slug}`)}
        activeOpacity={0.85}
      >
        {item.featuredImage ? (
          <Image source={{ uri: item.featuredImage }} style={styles.compactImage} resizeMode="cover" />
        ) : (
          <View style={styles.compactPlaceholder}>
            <Text style={styles.compactPlaceholderText}>PTM</Text>
          </View>
        )}
        <View style={styles.compactBody}>
          <Text style={styles.meta}>{metaText}</Text>
          <Text style={styles.compactTitle} numberOfLines={2}>
            {displayTitle}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/article/${item.slug}`)}
      activeOpacity={0.85}
    >
      {item.featuredImage ? (
        <Image source={{ uri: item.featuredImage }} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>PASS THE MIC</Text>
        </View>
      )}
      <View style={styles.body}>
        <Text style={styles.meta}>{metaText}</Text>
        <Text style={styles.title} numberOfLines={2}>
          {displayTitle}
        </Text>
        {item.summary ? (
          <Text style={styles.summary} numberOfLines={2}>
            {item.summary}
          </Text>
        ) : null}
        <EngagementBar contentId={item.id} slug={item.slug} title={item.title} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  image: { width: '100%', aspectRatio: 16 / 9, backgroundColor: COLORS.purple },
  placeholder: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: COLORS.purple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: { color: 'rgba(255,255,255,0.75)', fontSize: 12, fontWeight: '700', letterSpacing: 1.5 },
  body: { padding: 14 },
  meta: { color: COLORS.magenta, fontSize: 11, fontWeight: '700' },
  title: { color: COLORS.purple, fontSize: 17, fontWeight: '700', marginTop: 4 },
  summary: { color: COLORS.muted, fontSize: 13, marginTop: 6, lineHeight: 18 },
  compactCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 10,
    gap: 12,
    alignItems: 'center',
  },
  compactImage: { width: 92, height: 68, borderRadius: 8, backgroundColor: COLORS.purple },
  compactPlaceholder: {
    width: 92,
    height: 68,
    borderRadius: 8,
    backgroundColor: COLORS.purple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compactPlaceholderText: { color: COLORS.white, fontSize: 11, fontWeight: '700' },
  compactBody: { flex: 1, gap: 4 },
  compactTitle: { color: COLORS.purple, fontSize: 15, fontWeight: '700', lineHeight: 20 },
});
