import React, { useMemo, useState } from 'react';
import {
  Share,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MOCK_ARTICLES } from '@passthemic/mock-data';
import { useAuth } from '../../src/context/AuthContext';
import { StoryCard } from '../../src/components/StoryCard';
import { COLORS } from '../../src/theme/tokens';

type ProfileTab = 'saved' | 'liked' | 'videos' | 'posts';

const GUEST_BENEFITS = [
  { icon: 'bookmark-outline' as const, text: 'Save your favourite regional stories' },
  { icon: 'heart-outline' as const, text: 'Like and comment on posts' },
  { icon: 'create-outline' as const, text: 'Publish your own posts' },
  { icon: 'people-outline' as const, text: 'Follow creators and communities' },
  { icon: 'newspaper-outline' as const, text: 'Personalize your news feed' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, logout, language, setLanguage, dict, bookmarks, likes } = useAuth();
  const [activeTab, setActiveTab] = useState<ProfileTab>('saved');

  const savedItems = useMemo(
    () => MOCK_ARTICLES.filter((a) => bookmarks.includes(a.id)),
    [bookmarks]
  );
  const likedItems = useMemo(
    () => MOCK_ARTICLES.filter((a) => likes.includes(a.id)),
    [likes]
  );
  const videoItems = useMemo(
    () => MOCK_ARTICLES.filter((a) => a.contentType === 'VIDEO').slice(0, 6),
    []
  );
  const postItems = useMemo(
    () => MOCK_ARTICLES.filter((a) => a.contentType !== 'VIDEO').slice(0, 6),
    []
  );

  const tabItems =
    activeTab === 'saved'
      ? savedItems
      : activeTab === 'liked'
      ? likedItems
      : activeTab === 'videos'
      ? videoItems
      : postItems;

  const displayName = user?.email ? user.email.split('@')[0] : 'Reader';

  return (
    <View style={styles.root}>
      {/* FIXED HEADER */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Text style={styles.headerTitle}>{dict.navigation.profile}</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            onPress={() => router.push('/saved')}
            style={styles.iconBtn}
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={20} color={COLORS.purple} />
            <View style={styles.unreadDot} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setLanguage(language === 'en' ? 'te' : 'en')}
            style={styles.iconBtn}
            accessibilityLabel="Switch language"
          >
            <Ionicons name="settings-outline" size={20} color={COLORS.purple} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: insets.bottom + 24 }}
      >
        {user ? (
          <>
            {/* AUTHENTICATED PROFILE HEADER */}
            <View style={styles.profileCard}>
              <View style={styles.profileTopRow}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{displayName[0].toUpperCase()}</Text>
                </View>
                <View style={styles.statsRow}>
                  <TouchableOpacity style={styles.statBox} onPress={() => setActiveTab('posts')}>
                    <Text style={styles.statVal}>{postItems.length}</Text>
                    <Text style={styles.statLabel}>Posts</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.statBox} onPress={() => setActiveTab('saved')}>
                    <Text style={styles.statVal}>{bookmarks.length}</Text>
                    <Text style={styles.statLabel}>Saved</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.statBox} onPress={() => setActiveTab('liked')}>
                    <Text style={styles.statVal}>{likes.length}</Text>
                    <Text style={styles.statLabel}>Liked</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.nameRow}>
                <Text style={styles.fullName}>{displayName}</Text>
                <Ionicons name="checkmark-circle" size={16} color={COLORS.magenta} />
              </View>
              <Text style={styles.username}>@{displayName.toLowerCase()} · {user.roles[0] ?? 'Reader'}</Text>
              <Text style={styles.bio}>
                Hyderabad, Telangana · Preferred: {language === 'te' ? 'తెలుగు' : 'English'}
              </Text>

              <View style={styles.profileBtnRow}>
                <TouchableOpacity
                  style={styles.btnOutline}
                  onPress={() => router.push('/submit-story')}
                >
                  <Text style={styles.btnOutlineText}>Edit / Submit</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.btnOutline}
                  onPress={() =>
                    Share.share({
                      message: `Check out @${displayName.toLowerCase()} on PASS THE MIC`,
                    })
                  }
                >
                  <Text style={styles.btnOutlineText}>Share Profile</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* PROFILE CONTENT TABS */}
            <View style={styles.tabsRow}>
              {(['saved', 'liked', 'videos', 'posts'] as ProfileTab[]).map((tab) => {
                const active = activeTab === tab;
                return (
                  <TouchableOpacity
                    key={tab}
                    style={[styles.tabBtn, active && styles.tabBtnActive]}
                    onPress={() => setActiveTab(tab)}
                  >
                    <Text style={[styles.tabText, active && styles.tabTextActive]}>
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {tabItems.length === 0 ? (
              <View style={styles.emptyBox}>
                <Ionicons name="bookmark-outline" size={28} color={COLORS.muted} />
                <Text style={styles.emptyText}>No {activeTab} items yet.</Text>
              </View>
            ) : (
              <View style={{ gap: 10 }}>
                {tabItems.map((item) => (
                  <StoryCard key={item.id} item={item} variant="compact" />
                ))}
              </View>
            )}
          </>
        ) : (
          /* GUEST USER EXPERIENCE */
          <View style={styles.guestCard}>
            <View style={styles.guestAvatar}>
              <Ionicons name="mic" size={32} color={COLORS.white} />
            </View>
            <Text style={styles.guestKicker}>PASS THE MIC</Text>
            <Text style={styles.guestTitle}>Welcome to PASS THE MIC</Text>
            <Text style={styles.guestSub}>Your voice, your stories, your region.</Text>

            <View style={styles.guestActions}>
              <TouchableOpacity
                style={styles.btnPrimary}
                onPress={() => router.push('/login')}
              >
                <Text style={styles.btnPrimaryText}>{dict.common.signIn}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btnOutline}
                onPress={() => router.push('/register')}
              >
                <Text style={styles.btnOutlineText}>{dict.common.createAccount}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.benefitsList}>
              {GUEST_BENEFITS.map((b) => (
                <View key={b.text} style={styles.benefitRow}>
                  <Ionicons name={b.icon} size={18} color={COLORS.magenta} />
                  <Text style={styles.benefitText}>{b.text}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* ACCOUNT DASHBOARD SECTIONS */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Creator Studio</Text>
          <TouchableOpacity style={styles.menuRow} onPress={() => router.push('/(tabs)/mic')}>
            <Ionicons name="create-outline" size={20} color={COLORS.purple} />
            <Text style={styles.menuText}>Create Post</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuRow} onPress={() => router.push('/submit-story')}>
            <Ionicons name="document-text-outline" size={20} color={COLORS.purple} />
            <Text style={styles.menuText}>Submit Your Story</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Your Activity &amp; Preferences</Text>
          <TouchableOpacity style={styles.menuRow} onPress={() => router.push('/saved')}>
            <Ionicons name="bookmark-outline" size={20} color={COLORS.purple} />
            <Text style={styles.menuText}>Saved Stories ({bookmarks.length})</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuRow}
            onPress={() => setLanguage(language === 'en' ? 'te' : 'en')}
          >
            <Ionicons name="language-outline" size={20} color={COLORS.purple} />
            <Text style={styles.menuText}>
              Language: {language === 'te' ? 'తెలుగు (Telugu)' : 'English'}
            </Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
          </TouchableOpacity>
          {user && (
            <TouchableOpacity style={styles.menuRow} onPress={logout}>
              <Ionicons name="log-out-outline" size={20} color={COLORS.magenta} />
              <Text style={[styles.menuText, { color: COLORS.magenta }]}>Sign Out</Text>
              <Ionicons name="chevron-forward" size={18} color={COLORS.magenta} />
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.ivory },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: { color: COLORS.purple, fontSize: 22, fontWeight: '800' },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.ivory,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  unreadDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.magenta,
  },
  scroll: { flex: 1 },
  profileCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: COLORS.white, fontSize: 26, fontWeight: '800' },
  statsRow: { flex: 1, flexDirection: 'row', justifyContent: 'space-around' },
  statBox: { alignItems: 'center' },
  statVal: { fontSize: 18, fontWeight: '800', color: COLORS.purple },
  statLabel: { fontSize: 12, color: COLORS.muted },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  fullName: { fontSize: 17, fontWeight: '700', color: COLORS.purple },
  username: { fontSize: 13, color: COLORS.muted },
  bio: { fontSize: 13, color: '#2B2233' },
  profileBtnRow: { flexDirection: 'row', gap: 10, marginTop: 6 },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 4,
  },
  tabBtn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 8 },
  tabBtnActive: { backgroundColor: COLORS.purple },
  tabText: { fontSize: 13, fontWeight: '600', color: COLORS.muted },
  tabTextActive: { color: COLORS.white },
  emptyBox: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    gap: 8,
  },
  emptyText: { fontSize: 13, color: COLORS.muted },
  guestCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },
  guestAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.purple,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  guestKicker: { fontSize: 11, fontWeight: '800', color: COLORS.magenta, letterSpacing: 1.2 },
  guestTitle: { fontSize: 20, fontWeight: '800', color: COLORS.purple, textAlign: 'center' },
  guestSub: { fontSize: 13, color: COLORS.muted, textAlign: 'center' },
  guestActions: { flexDirection: 'row', gap: 10, width: '100%', marginTop: 8 },
  btnPrimary: {
    flex: 1,
    backgroundColor: COLORS.magenta,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  btnPrimaryText: { color: COLORS.white, fontWeight: '700', fontSize: 14 },
  btnOutline: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.purple,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  btnOutlineText: { color: COLORS.purple, fontWeight: '700', fontSize: 13 },
  benefitsList: { width: '100%', gap: 10, marginTop: 12 },
  benefitRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  benefitText: { fontSize: 13, color: '#2B2233' },
  sectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 14,
    gap: 4,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.purple,
    marginBottom: 6,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  menuText: { flex: 1, fontSize: 14, fontWeight: '600', color: COLORS.purple },
});
