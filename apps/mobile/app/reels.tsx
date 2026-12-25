import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AppState,
  Dimensions,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  type ViewToken,
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MOCK_ARTICLES } from '@passthemic/mock-data';
import { useAuth } from '../src/context/AuthContext';
import { YouTubeIFramePlayer } from '../src/components/YouTubeIFramePlayer';
import { ReelDetailsSheet, type ReelDetailItem } from '../src/components/ReelDetailsSheet';
import { parseYouTubeUrl } from '../src/utils/youtube-player.utils';
import { COLORS } from '../src/theme/tokens';

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ReelsScreen() {
  const router = useRouter();
  const [isFocused, setIsFocused] = useState(true);
  useFocusEffect(
    useCallback(() => {
      setIsFocused(true);
      return () => setIsFocused(false);
    }, [])
  );
  const insets = useSafeAreaInsets();
  const { bookmarks, toggleBookmark, likes, toggleLike, comments, addComment, dict } = useAuth();
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedMode, setFeedMode] = useState<'for_you' | 'following'>('for_you');
  const [followedCreators, setFollowedCreators] = useState<Record<string, boolean>>({});
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [appActive, setAppActive] = useState(true);
  const [isMaximized, setIsMaximized] = useState(false);
  const [viewportHeight, setViewportHeight] = useState(SCREEN_HEIGHT);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      setAppActive(state === 'active');
    });
    return () => sub.remove();
  }, []);
  const [commentsReelId, setCommentsReelId] = useState<string | null>(null);
  const [detailsReel, setDetailsReel] = useState<ReelDetailItem | null>(null);
  const [commentInput, setCommentInput] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [likedComments, setLikedComments] = useState<Record<string, boolean>>({});

  const reelsData = useMemo(
    () =>
      MOCK_ARTICLES.filter(
        (a) => a.contentType === 'VIDEO' && parseYouTubeUrl(a.sourceAttribution).valid
      ),
    []
  );

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index != null) {
        setActiveIndex(viewableItems[0].index);
      }
    }
  ).current;

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 60 }).current;

  const renderItem = useCallback(
    ({ item, index }: { item: (typeof reelsData)[number]; index: number }) => {
      const parsed = parseYouTubeUrl(item.sourceAttribution);
      const isActive = index === activeIndex;
      const isLiked = likes.includes(item.id);
      const isBookmarked = bookmarks.includes(item.id);
      const creatorName = item.authorName ?? 'PASS THE MIC';
      const isFollowing = !!followedCreators[creatorName];

      return (
        <View style={[styles.reelPage, { height: viewportHeight }]}>
          <View style={[styles.playerWrap, { maxHeight: viewportHeight }]}>
            {isActive && isFocused && appActive && parsed.valid && parsed.videoId ? (
              <YouTubeIFramePlayer
                videoId={parsed.videoId}
                originalUrl={parsed.originalUrl}
                format="short"
                title={item.title}
              />
            ) : (
              <View style={styles.inactivePlaceholder}>
                <Ionicons name="play-circle-outline" size={48} color={COLORS.white} />
              </View>
            )}
          </View>

          {/* Right-side interaction toolbar */}
          <View style={[styles.toolbar, { bottom: insets.bottom + 84 }]}>
            <TouchableOpacity
              style={styles.toolBtn}
              onPress={() => toggleLike(item.id)}
              accessibilityLabel="Like reel"
            >
              <Ionicons
                name={isLiked ? 'heart' : 'heart-outline'}
                size={28}
                color={isLiked ? COLORS.magenta : COLORS.white}
              />
              <Text style={styles.toolLabel}>{isLiked ? dict.common.like : dict.common.like}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.toolBtn}
              onPress={() => setCommentsReelId(item.id)}
              accessibilityLabel="Open comments"
            >
              <Ionicons name="chatbubble-outline" size={26} color={COLORS.white} />
              <Text style={styles.toolLabel}>{(comments[item.id] ?? []).length}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.toolBtn}
              onPress={() =>
                Share.share({
                  message: `${item.title}\n${parsed.originalUrl ?? ''}`,
                  title: item.title,
                })
              }
              accessibilityLabel="Share reel"
            >
              <Ionicons name="share-social-outline" size={26} color={COLORS.white} />
              <Text style={styles.toolLabel}>{dict.common.share}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.toolBtn}
              onPress={() => toggleBookmark(item.id)}
              accessibilityLabel="Bookmark reel"
            >
              <Ionicons
                name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={26}
                color={isBookmarked ? COLORS.magenta : COLORS.white}
              />
              <Text style={styles.toolLabel}>{dict.common.save}</Text>
            </TouchableOpacity>
          </View>

          {/* Bottom creator & caption overlay */}
          {!isMaximized && (
            <View style={[styles.bottomOverlay, { bottom: insets.bottom + 20 }]}>
              <View style={styles.creatorRow}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{creatorName.charAt(0).toUpperCase()}</Text>
                </View>
                <Text style={styles.creatorName}>{creatorName}</Text>
                <TouchableOpacity
                  style={[styles.followBtn, isFollowing && styles.followingBtn]}
                  onPress={() =>
                    setFollowedCreators((prev) => ({ ...prev, [creatorName]: !prev[creatorName] }))
                  }
                >
                  <Text style={styles.followText}>
                  {isFollowing ? dict.common.following : dict.common.follow}
                </Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity onPress={() => setDetailsReel(item)}>
                <Text style={styles.caption} numberOfLines={2}>
                  {item.title}
                </Text>
              </TouchableOpacity>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <TouchableOpacity onPress={() => setDetailsReel(item)}>
                  <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12, fontWeight: '600' }}>
                    {dict.common.more}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => router.push('/(tabs)/explore')}>
                  <Text style={{ color: COLORS.magenta, fontSize: 12, fontWeight: '700' }}>
                    #Telangana #PASSTheMIC
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      );
    },
    [activeIndex, appActive, bookmarks, comments, expandedIds, followedCreators, insets.bottom, isFocused, isMaximized, likes, router, toggleBookmark, toggleLike, viewportHeight]
  );

  return (
    <View
      style={styles.root}
      onLayout={(e) => {
        const h = e.nativeEvent.layout.height;
        if (h > 0 && h !== viewportHeight) setViewportHeight(h);
      }}
    >
      {/* Top overlay */}
      <View style={[styles.topOverlay, { top: insets.top + 8 }]}>
        <TouchableOpacity
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)'))}
          style={styles.backBtn}
          accessibilityLabel="Back"
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
        {!isMaximized ? (
          <View style={styles.modeTabs}>
            <TouchableOpacity onPress={() => setFeedMode('for_you')}>
              <Text style={[styles.modeText, feedMode === 'for_you' && styles.modeTextActive]}>
                For You
              </Text>
            </TouchableOpacity>
            <Text style={styles.modeDivider}>|</Text>
            <TouchableOpacity onPress={() => setFeedMode('following')}>
              <Text style={[styles.modeText, feedMode === 'following' && styles.modeTextActive]}>
                Following
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View />
        )}
        <TouchableOpacity
          onPress={() => setIsMaximized((prev) => !prev)}
          style={styles.backBtn}
          accessibilityLabel={isMaximized ? 'Minimize video' : 'Maximize video'}
        >
          <Ionicons
            name={isMaximized ? 'contract-outline' : 'expand-outline'}
            size={20}
            color={COLORS.white}
          />
        </TouchableOpacity>
      </View>

      <FlatList
        data={reelsData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        pagingEnabled
        scrollEnabled={commentsReelId === null && detailsReel === null}
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(_, index) => ({
          length: viewportHeight,
          offset: viewportHeight * index,
          index,
        })}
      />

      {/* Instagram-style Comments Bottom Sheet */}
      <Modal
        visible={commentsReelId !== null}
        animationType="slide"
        transparent
        onRequestClose={() => setCommentsReelId(null)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.sheetBackdrop}
        >
          <TouchableOpacity
            style={{ flex: 1 }}
            activeOpacity={1}
            onPress={() => setCommentsReelId(null)}
          />
          <View style={[styles.sheetContainer, { paddingBottom: insets.bottom + 12 }]}>
            <View style={styles.dragHandle} />
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>
                Comments ({commentsReelId ? (comments[commentsReelId] ?? []).length : 0})
              </Text>
              <TouchableOpacity
                onPress={() => setCommentsReelId(null)}
                accessibilityLabel="Close comments"
              >
                <Ionicons name="close" size={22} color={COLORS.purple} />
              </TouchableOpacity>
            </View>

            <ScrollView style={{ maxHeight: 340 }} contentContainerStyle={{ gap: 10 }}>
              {!commentsReelId || (comments[commentsReelId] ?? []).length === 0 ? (
                <Text style={styles.emptyComments}>
                  No comments yet. Be the first to comment!
                </Text>
              ) : (
                (comments[commentsReelId] ?? []).map((c) => {
                  const isCommentLiked = !!likedComments[c.id];
                  return (
                    <View key={c.id} style={styles.commentCard}>
                      <View style={styles.commentRow}>
                        <View style={styles.commentAvatar}>
                          <Text style={styles.commentAvatarText}>
                            {(c.authorName || 'U').charAt(0).toUpperCase()}
                          </Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                            <Text style={styles.commentAuthor}>{c.authorName}</Text>
                            <Text style={styles.commentTime}>
                              {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : 'Just now'}
                            </Text>
                          </View>
                          <Text style={styles.commentBody}>{c.body}</Text>
                          <TouchableOpacity
                            onPress={() => {
                              setReplyingTo(c.authorName);
                              setCommentInput(`@${c.authorName} `);
                            }}
                          >
                            <Text style={styles.replyLink}>Reply</Text>
                          </TouchableOpacity>
                        </View>
                        <TouchableOpacity
                          onPress={() =>
                            setLikedComments((prev) => ({ ...prev, [c.id]: !prev[c.id] }))
                          }
                          style={{ alignItems: 'center', paddingLeft: 8 }}
                          accessibilityLabel="Like comment"
                        >
                          <Ionicons
                            name={isCommentLiked ? 'heart' : 'heart-outline'}
                            size={16}
                            color={isCommentLiked ? COLORS.magenta : COLORS.muted}
                          />
                          <Text style={styles.commentLikeCount}>{isCommentLiked ? 1 : 0}</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                })
              )}
            </ScrollView>

            {replyingTo ? (
              <View style={styles.replyBanner}>
                <Text style={styles.replyBannerText}>Replying to {replyingTo}</Text>
                <TouchableOpacity onPress={() => setReplyingTo(null)}>
                  <Ionicons name="close-circle" size={16} color={COLORS.muted} />
                </TouchableOpacity>
              </View>
            ) : null}

            <View style={styles.composerRow}>
              <TextInput
                style={styles.commentInput}
                placeholder="Add a comment..."
                placeholderTextColor={COLORS.muted}
                value={commentInput}
                onChangeText={setCommentInput}
              />
              <TouchableOpacity
                style={styles.postBtn}
                onPress={() => {
                  if (commentsReelId && commentInput.trim()) {
                    addComment(commentsReelId, commentInput.trim());
                    setCommentInput('');
                    setReplyingTo(null);
                  }
                }}
              >
                <Text style={styles.postBtnText}>Post</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
      {/* Complete Post Details Bottom Sheet */}
      <ReelDetailsSheet
        visible={detailsReel !== null}
        item={detailsReel}
        isLiked={detailsReel ? likes.includes(detailsReel.id) : false}
        isBookmarked={detailsReel ? bookmarks.includes(detailsReel.id) : false}
        isFollowing={
          detailsReel ? !!followedCreators[detailsReel.authorName ?? 'PASS THE MIC'] : false
        }
        comments={detailsReel ? comments[detailsReel.id] ?? [] : []}
        onClose={() => setDetailsReel(null)}
        onToggleLike={() => detailsReel && toggleLike(detailsReel.id)}
        onToggleBookmark={() => detailsReel && toggleBookmark(detailsReel.id)}
        onToggleFollow={() => {
          if (!detailsReel) return;
          const name = detailsReel.authorName ?? 'PASS THE MIC';
          setFollowedCreators((prev) => ({ ...prev, [name]: !prev[name] }));
        }}
        onAddComment={(text) => detailsReel && addComment(detailsReel.id, text)}
        onHashtagPress={() => {
          setDetailsReel(null);
          router.push('/(tabs)/explore');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000',
  },
  reelPage: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    justifyContent: 'center',
    backgroundColor: '#000',
  },
  playerWrap: {
    width: SCREEN_WIDTH,
    maxHeight: SCREEN_HEIGHT * 0.78,
    justifyContent: 'center',
  },
  inactivePlaceholder: {
    aspectRatio: 9 / 16,
    backgroundColor: '#12081B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topOverlay: {
    position: 'absolute',
    left: 14,
    right: 14,
    zIndex: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeTabs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  modeText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    fontWeight: '600',
  },
  modeTextActive: {
    color: COLORS.white,
    fontWeight: '700',
  },
  modeDivider: {
    color: 'rgba(255,255,255,0.35)',
  },
  toolbar: {
    position: 'absolute',
    right: 14,
    zIndex: 15,
    alignItems: 'center',
    gap: 18,
  },
  toolBtn: {
    alignItems: 'center',
    gap: 4,
  },
  toolLabel: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '600',
  },
  bottomOverlay: {
    position: 'absolute',
    left: 14,
    right: 80,
    zIndex: 15,
    gap: 8,
  },
  creatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.magenta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 13,
  },
  creatorName: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
  },
  followBtn: {
    borderWidth: 1,
    borderColor: COLORS.white,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  followingBtn: {
    backgroundColor: COLORS.magenta,
    borderColor: COLORS.magenta,
  },
  followText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '600',
  },
  caption: {
    color: COLORS.white,
    fontSize: 13,
    lineHeight: 18,
  },
  sheetBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  dragHandle: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(40,16,57,0.2)',
    alignSelf: 'center',
    marginBottom: 10,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sheetTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.purple,
  },
  emptyComments: {
    color: COLORS.muted,
    textAlign: 'center',
    paddingVertical: 28,
    fontSize: 13,
  },
  commentCard: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(40,16,57,0.06)',
  },
  commentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  commentAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commentAvatarText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  commentAuthor: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.purple,
  },
  commentTime: {
    fontSize: 11,
    color: COLORS.muted,
  },
  commentBody: {
    fontSize: 13,
    color: '#2B2233',
    marginTop: 2,
    lineHeight: 18,
  },
  replyLink: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.muted,
    marginTop: 4,
  },
  commentLikeCount: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 2,
  },
  replyBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.ivory,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 8,
  },
  replyBannerText: {
    fontSize: 12,
    color: COLORS.purple,
  },
  composerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  commentInput: {
    flex: 1,
    backgroundColor: COLORS.ivory,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 9,
    fontSize: 13,
    color: COLORS.purple,
  },
  postBtn: {
    backgroundColor: COLORS.magenta,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
  },
  postBtnText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 13,
  },
});
