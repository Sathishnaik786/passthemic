import { useEffect, useState } from 'react';
import {
  ScrollView,
  Text,
  View,
  Image,
  TouchableOpacity,
  Share,
  TextInput,
  Modal,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { YouTubeIFramePlayer } from '../../../src/components/YouTubeIFramePlayer';
import { parseYouTubeUrl } from '../../../src/utils/youtube-player.utils';
import { MOCK_ARTICLES } from '@passthemic/mock-data';
import { apiRequest } from '../../../src/lib/api';
import { useAuth } from '../../../src/context/AuthContext';
import { translateText } from '../../../src/services/i18n/translation.service';
import { EngagementBar } from '../../../src/components/EngagementBar';
import { StoryCard } from '../../../src/components/StoryCard';
import { COLORS } from '../../../src/theme/tokens';

interface ArticleDetail {
  id: string;
  slug: string;
  title: string;
  titleTe?: string | null;
  contentType?: string;
  subtitle: string | null;
  region: string;
  authorName?: string;
  publishedAt?: string;
  readingTimeMinutes: number;
  featuredImage?: string;
  sourceAttribution?: string;
  blocks: Array<{ id: string; type: string; data: Record<string, unknown> }>;
}



export default function ArticleDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { bookmarks, toggleBookmark, comments, addComment, deleteComment, language } = useAuth();
  const [article, setArticle] = useState<ArticleDetail | null>(null);
  const [translatedTitle, setTranslatedTitle] = useState<string | null>(null);
  const [translatedBlocks, setTranslatedBlocks] = useState<Record<string, string>>({});
  const [translating, setTranslating] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!article || language !== 'te') {
      setTranslatedTitle(null);
      setTranslatedBlocks({});
      setTranslating(false);
      return;
    }
    setTranslating(true);
    const titlePromise = article.titleTe
      ? Promise.resolve(article.titleTe)
      : translateText(article.title, 'te', 'en').then((r) => r.translatedText);

    const blockPromises = (article.blocks ?? []).map(async (b) => {
      const txt = typeof b.data.text === 'string' ? b.data.text : '';
      if (!txt) return [b.id, ''] as const;
      const res = await translateText(txt, 'te', 'en');
      return [b.id, res.translatedText] as const;
    });

    Promise.all([titlePromise, Promise.all(blockPromises)]).then(([tTitle, bEntries]) => {
      if (cancelled) return;
      setTranslatedTitle(tTitle);
      setTranslatedBlocks(Object.fromEntries(bEntries));
      setTranslating(false);
    });
    return () => {
      cancelled = true;
    };
  }, [article, language]);
  const [commentInput, setCommentInput] = useState('');
  const [commentsSheetOpen, setCommentsSheetOpen] = useState(false);
  const [likedComments, setLikedComments] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!slug) return;
    apiRequest<ArticleDetail>(`/content/${encodeURIComponent(slug)}`).then((res) => {
      if (res.success && res.data) setArticle(res.data);
    });
  }, [slug]);

  if (!article) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <Text style={{ color: COLORS.muted }}>Loading story...</Text>
      </View>
    );
  }

  const isSaved = bookmarks.includes(article.id);
  const articleComments = comments[article.id] ?? [];
  const related = MOCK_ARTICLES.filter((a) => a.slug !== article.slug && a.region === article.region).slice(0, 3);

  function handlePostComment() {
    if (!article || !commentInput.trim()) return;
    addComment(article.id, commentInput);
    setCommentInput('');
  }

  return (
    <View style={styles.root}>
      {/* FIXED EDITORIAL HEADER */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn} accessibilityLabel="Back">
          <Ionicons name="arrow-back" size={20} color={COLORS.purple} />
        </TouchableOpacity>

        <Text style={styles.headerBrand}>
          PASS THE <Text style={{ color: COLORS.magenta }}>MIC</Text>
        </Text>

        <View style={styles.headerActions}>
          <TouchableOpacity onPress={() => toggleBookmark(article.id)} style={styles.iconBtn} accessibilityLabel="Bookmark">
            <Ionicons
              name={isSaved ? 'bookmark' : 'bookmark-outline'}
              size={20}
              color={isSaved ? COLORS.magenta : COLORS.purple}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => Share.share({ message: `${article.title} — PASS THE MIC` })}
            style={styles.iconBtn}
            accessibilityLabel="Share"
          >
            <Ionicons name="share-outline" size={20} color={COLORS.purple} />
          </TouchableOpacity>
        </View>
      </View>

      {/* INDEPENDENTLY SCROLLABLE ARTICLE */}
      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
        {(() => {
          const parsedYt = parseYouTubeUrl(article.sourceAttribution);
          if (parsedYt.valid && parsedYt.videoId) {
            return (
              <YouTubeIFramePlayer
                videoId={parsedYt.videoId}
                originalUrl={parsedYt.originalUrl}
                format={parsedYt.format}
                title={article.title}
              />
            );
          }
          if (article.featuredImage) {
            return <Image source={{ uri: article.featuredImage }} style={styles.heroImage} resizeMode="cover" />;
          }
          return null;
        })()}

        <View style={styles.contentWrap}>
          <Text style={styles.kicker}>
            {article.contentType ? `${article.contentType} · ` : ''}
            {article.region.replace('_', ' ')} · {article.readingTimeMinutes} min
          </Text>
          <Text style={styles.title}>
            {language === 'te' && translatedTitle ? translatedTitle : article.title}
          </Text>
          {translating ? (
            <Text style={{ fontSize: 12, color: COLORS.magenta, marginTop: 2 }}>
              Translating to తెలుగు...
            </Text>
          ) : null}
          {article.titleTe ? <Text style={styles.titleTe}>{article.titleTe}</Text> : null}
          {article.subtitle ? <Text style={styles.subtitle}>{article.subtitle}</Text> : null}

          <View style={styles.authorRow}>
            <View style={styles.authorAvatar}>
              <Text style={styles.authorInitial}>
                {(article.authorName ?? 'P')[0].toUpperCase()}
              </Text>
            </View>
            <View>
              <Text style={styles.authorName}>{article.authorName ?? 'PASS THE MIC Desk'}</Text>
              {article.publishedAt ? (
                <Text style={styles.pubDate}>
                  {new Date(article.publishedAt).toLocaleDateString()}
                </Text>
              ) : null}
            </View>
          </View>

          <View style={styles.divider} />

          <View style={{ gap: 14 }}>
            {(article.blocks ?? []).map((block) => {
              const rawText = typeof block.data.text === 'string' ? block.data.text : '';
              const text =
                language === 'te' && translatedBlocks[block.id]
                  ? translatedBlocks[block.id]
                  : rawText;
              if (block.type === 'quote') {
                return (
                  <View key={block.id} style={styles.quoteBox}>
                    <Text style={styles.quoteText}>{text}</Text>
                  </View>
                );
              }
              return (
                <Text key={block.id} style={styles.body}>
                  {text}
                </Text>
              );
            })}
          </View>

          <EngagementBar contentId={article.id} slug={article.slug} title={article.title} />

          {/* COMMENTS */}
          <View style={styles.commentsSection}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={styles.sectionTitle}>Comments ({articleComments.length})</Text>
              <TouchableOpacity onPress={() => setCommentsSheetOpen(true)}>
                <Text style={{ color: COLORS.magenta, fontSize: 13, fontWeight: '600' }}>Open Sheet</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.commentComposer}>
              <TextInput
                style={styles.commentInput}
                placeholder="Write a comment..."
                value={commentInput}
                onChangeText={setCommentInput}
              />
              <TouchableOpacity style={styles.commentBtn} onPress={handlePostComment}>
                <Text style={styles.commentBtnText}>Post</Text>
              </TouchableOpacity>
            </View>
            {articleComments.map((c) => (
              <View key={c.id} style={styles.commentCard}>
                <View style={styles.commentHead}>
                  <Text style={styles.commentAuthor}>{c.authorName}</Text>
                  <TouchableOpacity onPress={() => deleteComment(article.id, c.id)}>
                    <Ionicons name="trash-outline" size={15} color={COLORS.muted} />
                  </TouchableOpacity>
                </View>
                <Text style={styles.commentBody}>{c.body}</Text>
              </View>
            ))}
          </View>

          {/* RELATED STORIES */}
          {related.length > 0 && (
            <View style={styles.relatedSection}>
              <Text style={styles.sectionTitle}>
                {article.contentType === 'VIDEO' || article.contentType === 'PODCAST'
                  ? 'Related Videos & Podcasts'
                  : 'Related Stories'}
              </Text>
              <View style={{ gap: 10 }}>
                {related.map((r) => (
                  <StoryCard key={r.id} item={r} variant="compact" />
                ))}
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      <Modal
        visible={commentsSheetOpen}
        animationType="slide"
        transparent
        onRequestClose={() => setCommentsSheetOpen(false)}
      >
        <View style={styles.sheetBackdrop}>
          <View style={[styles.sheetContainer, { paddingBottom: insets.bottom + 16 }]}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sectionTitle}>Comments ({articleComments.length})</Text>
              <TouchableOpacity onPress={() => setCommentsSheetOpen(false)} accessibilityLabel="Close comments">
                <Ionicons name="close" size={22} color={COLORS.purple} />
              </TouchableOpacity>
            </View>
            <ScrollView style={{ maxHeight: 340 }} contentContainerStyle={{ gap: 10 }}>
              {articleComments.length === 0 ? (
                <Text style={{ color: COLORS.muted, textAlign: 'center', paddingVertical: 24 }}>
                  No comments yet. Be the first to share your thoughts!
                </Text>
              ) : (
                articleComments.map((c) => {
                  const isLiked = !!likedComments[c.id];
                  return (
                    <View key={c.id} style={styles.commentCard}>
                      <View style={styles.commentHead}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                          <View style={styles.commentAvatar}>
                            <Text style={styles.commentAvatarText}>
                              {(c.authorName || 'U').charAt(0).toUpperCase()}
                            </Text>
                          </View>
                          <View>
                            <Text style={styles.commentAuthor}>{c.authorName}</Text>
                            <Text style={{ fontSize: 11, color: COLORS.muted }}>
                              {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : 'Just now'}
                            </Text>
                          </View>
                        </View>
                        <TouchableOpacity
                          onPress={() =>
                            setLikedComments((prev) => ({ ...prev, [c.id]: !prev[c.id] }))
                          }
                          accessibilityLabel="Like comment"
                        >
                          <Ionicons
                            name={isLiked ? 'heart' : 'heart-outline'}
                            size={16}
                            color={isLiked ? COLORS.magenta : COLORS.muted}
                          />
                        </TouchableOpacity>
                      </View>
                      <Text style={styles.commentBody}>{c.body}</Text>
                    </View>
                  );
                })
              )}
            </ScrollView>
            <View style={[styles.commentComposer, { marginTop: 12 }]}>
              <TextInput
                style={styles.commentInput}
                placeholder="Write a comment..."
                value={commentInput}
                onChangeText={setCommentInput}
              />
              <TouchableOpacity style={styles.commentBtn} onPress={handlePostComment}>
                <Text style={styles.commentBtnText}>Post</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.ivory },
  titleTe: { fontSize: 16, fontWeight: '600', color: COLORS.purple, marginTop: 4 },
  sheetBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  commentAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commentAvatarText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  center: { flex: 1, backgroundColor: COLORS.ivory, justifyContent: 'center', alignItems: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerBrand: { color: COLORS.purple, fontSize: 16, fontWeight: '800', letterSpacing: -0.3 },
  headerActions: { flexDirection: 'row', gap: 6 },
  iconBtn: { padding: 6 },
  scroll: { flex: 1 },
  heroImage: { width: '100%', aspectRatio: 16 / 9, backgroundColor: COLORS.purple },
  contentWrap: { padding: 18, gap: 12 },
  kicker: { color: COLORS.magenta, fontSize: 11, fontWeight: '700', letterSpacing: 0.8 },
  title: { color: COLORS.purple, fontSize: 25, fontWeight: '800', lineHeight: 32 },
  subtitle: { color: COLORS.muted, fontSize: 16, lineHeight: 23 },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4 },
  authorAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.purple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  authorInitial: { color: COLORS.white, fontSize: 14, fontWeight: '700' },
  authorName: { color: COLORS.purple, fontSize: 13, fontWeight: '700' },
  pubDate: { color: COLORS.muted, fontSize: 11 },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 4 },
  body: { color: COLORS.text, fontSize: 16, lineHeight: 26 },
  quoteBox: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.magenta,
    backgroundColor: COLORS.white,
    padding: 14,
    borderRadius: 6,
  },
  quoteText: { color: COLORS.purple, fontSize: 16, fontStyle: 'italic', lineHeight: 24 },
  commentsSection: { marginTop: 16, gap: 10 },
  sectionTitle: { color: COLORS.purple, fontSize: 17, fontWeight: '800' },
  commentComposer: { flexDirection: 'row', gap: 8 },
  commentInput: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  commentBtn: {
    backgroundColor: COLORS.purple,
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  commentBtnText: { color: COLORS.white, fontSize: 13, fontWeight: '700' },
  commentCard: { backgroundColor: COLORS.white, borderRadius: 10, padding: 12, gap: 4 },
  commentHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  commentAuthor: { color: COLORS.purple, fontSize: 12, fontWeight: '700' },
  commentBody: { color: COLORS.text, fontSize: 14 },
  relatedSection: { marginTop: 16, gap: 10 },
});
