import { View, Text, TouchableOpacity, Share, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../theme/tokens';

export function EngagementBar({
  contentId,
  slug,
  title,
}: {
  contentId: string;
  slug: string;
  title: string;
}) {
  const router = useRouter();
  const { likes, toggleLike, bookmarks, toggleBookmark, comments } = useAuth();
  const isLiked = likes.includes(contentId);
  const isSaved = bookmarks.includes(contentId);
  const commentCount = (comments[contentId] ?? []).length;

  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => toggleLike(contentId)}
          accessibilityLabel="Like"
        >
          <Ionicons
            name={isLiked ? 'heart' : 'heart-outline'}
            size={18}
            color={isLiked ? COLORS.magenta : COLORS.muted}
          />
          {isLiked ? <Text style={styles.countActive}>1</Text> : null}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => router.push(`/article/${slug}`)}
          accessibilityLabel="Comments"
        >
          <Ionicons name="chatbubble-outline" size={17} color={COLORS.muted} />
          {commentCount > 0 ? <Text style={styles.count}>{commentCount}</Text> : null}
        </TouchableOpacity>
      </View>

      <View style={styles.right}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => Share.share({ message: `${title} — PASS THE MIC` })}
          accessibilityLabel="Share"
        >
          <Ionicons name="share-social-outline" size={18} color={COLORS.muted} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => toggleBookmark(contentId)}
          accessibilityLabel="Bookmark"
        >
          <Ionicons
            name={isSaved ? 'bookmark' : 'bookmark-outline'}
            size={18}
            color={isSaved ? COLORS.magenta : COLORS.muted}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
    marginTop: 10,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  right: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  btn: { flexDirection: 'row', alignItems: 'center', gap: 4, padding: 2 },
  count: { fontSize: 12, color: COLORS.muted, fontWeight: '600' },
  countActive: { fontSize: 12, color: COLORS.magenta, fontWeight: '700' },
});
