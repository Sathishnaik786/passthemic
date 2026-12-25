import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { YouTubeIFramePlayer } from '../src/components/YouTubeIFramePlayer';
import { COLORS } from '../src/theme/tokens';

// Official YouTube IFrame API documentation control video
const CONTROL_VIDEO_ID = 'M7lc1UVf-VE';
const CONTROL_VIDEO_URL = `https://www.youtube.com/watch?v=${CONTROL_VIDEO_ID}`;

export default function DevPlayerTestScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  if (!__DEV__) {
    return null;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 32, paddingHorizontal: 16 }}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Dev Control Video Test</Text>
      </View>

      <Text style={styles.meta}>Control Video ID: {CONTROL_VIDEO_ID}</Text>
      <Text style={styles.meta}>Origin / Base URL: https://passthemic.in</Text>

      <View style={styles.playerWrap}>
        <YouTubeIFramePlayer
          videoId={CONTROL_VIDEO_ID}
          originalUrl={CONTROL_VIDEO_URL}
          format="standard"
          title="YouTube IFrame API Control Video"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.ivory,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  backBtn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: COLORS.purple,
    borderRadius: 8,
  },
  backText: {
    color: COLORS.white,
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.purple,
  },
  meta: {
    fontSize: 12,
    color: '#6E6474',
    marginBottom: 4,
  },
  playerWrap: {
    marginTop: 12,
  },
});
