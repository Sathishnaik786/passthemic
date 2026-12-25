import React, { useState } from 'react';
import {
  Dimensions,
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
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../theme/tokens';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface ReelDetailItem {
  id: string;
  slug: string;
  title: string;
  titleTe?: string | null;
  subtitle?: string | null;
  region?: string;
  authorName?: string;
  publishedAt?: string;
  sourceAttribution?: string;
}

export interface ReelComment {
  id: string;
  authorName: string;
  body: string;
  createdAt?: string;
}

interface ReelDetailsSheetProps {
  visible: boolean;
  item: ReelDetailItem | null;
  isLiked: boolean;
  isBookmarked: boolean;
  isFollowing: boolean;
  comments: ReelComment[];
  onClose: () => void;
  onToggleLike: () => void;
  onToggleBookmark: () => void;
  onToggleFollow: () => void;
  onAddComment: (text: string) => void;
  onHashtagPress: () => void;
}

export function ReelDetailsSheet({
  visible,
  item,
  isLiked,
  isBookmarked,
  isFollowing,
  comments,
  onClose,
  onToggleLike,
  onToggleBookmark,
  onToggleFollow,
  onAddComment,
  onHashtagPress,
}: ReelDetailsSheetProps) {
  const insets = useSafeAreaInsets();
  const [isExpanded, setIsExpanded] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [likedComments, setLikedComments] = useState<Record<string, boolean>>({});

  if (!item) return null;

  const creatorName = item.authorName ?? 'PASS THE MIC';

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={onClose} />
        <View
          style={[
            styles.sheet,
            {
              height: isExpanded ? SCREEN_HEIGHT * 0.94 : SCREEN_HEIGHT * 0.8,
              paddingBottom: insets.bottom + 12,
            },
          ]}
        >
          <View style={styles.dragHandle} />
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Post Details</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <TouchableOpacity
                onPress={() => setIsExpanded((prev) => !prev)}
                accessibilityLabel={isExpanded ? 'Collapse sheet' : 'Expand sheet'}
              >
                <Ionicons
                  name={isExpanded ? 'contract-outline' : 'expand-outline'}
                  size={20}
                  color={COLORS.purple}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={onClose} accessibilityLabel="Close post details">
                <Ionicons name="close" size={22} color={COLORS.purple} />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 14, paddingBottom: 16 }}>
            {/* Creator section */}
            <View style={styles.creatorRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{creatorName.charAt(0).toUpperCase()}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.creatorName}>{creatorName}</Text>
                {item.publishedAt ? (
                  <Text style={styles.dateText}>
                    {new Date(item.publishedAt).toLocaleDateString()}
                  </Text>
                ) : null}
              </View>
              <TouchableOpacity
                style={[styles.followBtn, isFollowing && styles.followingBtn]}
                onPress={onToggleFollow}
              >
                <Text style={[styles.followText, isFollowing && { color: COLORS.white }]}>
                  {isFollowing ? 'Following' : 'Follow'}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Post content */}
            <Text style={styles.title}>{item.title}</Text>
            {item.titleTe ? <Text style={styles.titleTe}>{item.titleTe}</Text> : null}
            {item.subtitle ? <Text style={styles.body}>{item.subtitle}</Text> : null}

            <TouchableOpacity onPress={onHashtagPress}>
              <Text style={styles.hashtags}>
                #{item.region?.replace('_', '') ?? 'Telangana'} #PASSTheMIC
              </Text>
            </TouchableOpacity>

            {item.sourceAttribution ? (
              <Text style={styles.source} numberOfLines={1}>
                Source: {item.sourceAttribution}
              </Text>
            ) : null}

            {/* Engagement row */}
            <View style={styles.engagementRow}>
              <TouchableOpacity style={styles.engBtn} onPress={onToggleLike}>
                <Ionicons
                  name={isLiked ? 'heart' : 'heart-outline'}
                  size={20}
                  color={isLiked ? COLORS.magenta : COLORS.purple}
                />
                <Text style={styles.engText}>{isLiked ? 'Liked' : 'Like'}</Text>
              </TouchableOpacity>
              <View style={styles.engBtn}>
                <Ionicons name="chatbubble-outline" size={19} color={COLORS.purple} />
                <Text style={styles.engText}>{comments.length} Comments</Text>
              </View>
              <TouchableOpacity
                style={styles.engBtn}
                onPress={() =>
                  Share.share({
                    message: `${item.title}\n${item.sourceAttribution ?? ''}`,
                    title: item.title,
                  })
                }
              >
                <Ionicons name="share-social-outline" size={20} color={COLORS.purple} />
                <Text style={styles.engText}>Share</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.engBtn} onPress={onToggleBookmark}>
                <Ionicons
                  name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                  size={20}
                  color={isBookmarked ? COLORS.magenta : COLORS.purple}
                />
                <Text style={styles.engText}>{isBookmarked ? 'Saved' : 'Save'}</Text>
              </TouchableOpacity>
            </View>

            {/* Comments list */}
            <Text style={styles.sectionLabel}>Comments ({comments.length})</Text>
            {comments.length === 0 ? (
              <Text style={styles.emptyText}>No comments yet. Be the first to comment!</Text>
            ) : (
              comments.map((c) => {
                const cLiked = !!likedComments[c.id];
                return (
                  <View key={c.id} style={styles.commentCard}>
                    <View style={styles.commentAvatar}>
                      <Text style={styles.commentAvatarText}>
                        {(c.authorName || 'U').charAt(0).toUpperCase()}
                      </Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.commentAuthor}>{c.authorName}</Text>
                      <Text style={styles.commentBody}>{c.body}</Text>
                    </View>
                    <TouchableOpacity
                      onPress={() =>
                        setLikedComments((prev) => ({ ...prev, [c.id]: !prev[c.id] }))
                      }
                    >
                      <Ionicons
                        name={cLiked ? 'heart' : 'heart-outline'}
                        size={16}
                        color={cLiked ? COLORS.magenta : COLORS.muted}
                      />
                    </TouchableOpacity>
                  </View>
                );
              })
            )}
          </ScrollView>

          <View style={styles.composerRow}>
            <TextInput
              style={styles.input}
              placeholder="Add a comment..."
              placeholderTextColor={COLORS.muted}
              value={commentInput}
              onChangeText={setCommentInput}
            />
            <TouchableOpacity
              style={styles.postBtn}
              onPress={() => {
                if (commentInput.trim()) {
                  onAddComment(commentInput.trim());
                  setCommentInput('');
                }
              }}
            >
              <Text style={styles.postBtnText}>Post</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(40,16,57,0.2)',
    alignSelf: 'center',
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(40,16,57,0.08)',
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.purple,
  },
  creatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 15,
  },
  creatorName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.purple,
  },
  dateText: {
    fontSize: 11,
    color: COLORS.muted,
  },
  followBtn: {
    borderWidth: 1,
    borderColor: COLORS.purple,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  followingBtn: {
    backgroundColor: COLORS.magenta,
    borderColor: COLORS.magenta,
  },
  followText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.purple,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.purple,
    lineHeight: 23,
  },
  titleTe: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.purple,
    lineHeight: 22,
  },
  body: {
    fontSize: 14,
    color: '#2B2233',
    lineHeight: 20,
  },
  hashtags: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.magenta,
  },
  source: {
    fontSize: 11,
    color: COLORS.muted,
  },
  engagementRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(40,16,57,0.08)',
  },
  engBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  engText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.purple,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.purple,
  },
  emptyText: {
    fontSize: 13,
    color: COLORS.muted,
    textAlign: 'center',
    paddingVertical: 16,
  },
  commentCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingVertical: 6,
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
    fontSize: 11,
    fontWeight: '700',
  },
  commentAuthor: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.purple,
  },
  commentBody: {
    fontSize: 13,
    color: '#2B2233',
    marginTop: 2,
  },
  composerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(40,16,57,0.08)',
  },
  input: {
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
