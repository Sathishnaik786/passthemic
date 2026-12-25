import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../../src/theme/tokens';

export default function MicScreen() {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<'POST' | 'STORY'>('POST');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  function handleSave(statusLabel: string) {
    if (!body.trim()) return;
    setSavedMsg(`${statusLabel} saved locally.`);
    setTitle('');
    setBody('');
  }

  return (
    <View style={styles.root}>
      {/* FIXED CREATOR HEADER */}
      <View style={[styles.fixedHeader, { paddingTop: insets.top + 8 }]}>
        <Text style={styles.title}>Your Mic</Text>
        <Text style={styles.sub}>Create posts or submit stories to the editorial desk.</Text>
        <View style={styles.pills}>
          <TouchableOpacity
            onPress={() => setMode('POST')}
            style={[styles.pill, mode === 'POST' && styles.pillActive]}
          >
            <Text style={[styles.pillText, mode === 'POST' && styles.pillTextActive]}>Create Post</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setMode('STORY')}
            style={[styles.pill, mode === 'STORY' && styles.pillActive]}
          >
            <Text style={[styles.pillText, mode === 'STORY' && styles.pillTextActive]}>Submit Story</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* INDEPENDENTLY SCROLLABLE EDITOR */}
      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16, gap: 14 }}>
        {mode === 'STORY' && (
          <TextInput
            style={styles.input}
            placeholder="Story Headline"
            value={title}
            onChangeText={setTitle}
          />
        )}

        <TextInput
          style={[styles.input, { height: 140, textAlignVertical: 'top' }]}
          placeholder={mode === 'POST' ? 'Share your perspective...' : 'Write your story...'}
          multiline
          value={body}
          onChangeText={setBody}
        />

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <TouchableOpacity style={styles.btnSecondary} onPress={() => handleSave('Draft')}>
            <Text style={styles.btnSecondaryText}>Save Draft</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={() => handleSave(mode === 'POST' ? 'Post' : 'Story submission')}
          >
            <Text style={styles.btnPrimaryText}>{mode === 'POST' ? 'Publish' : 'Submit'}</Text>
          </TouchableOpacity>
        </View>

        {savedMsg ? <Text style={styles.msg}>{savedMsg}</Text> : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.ivory },
  fixedHeader: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 8,
  },
  title: { color: COLORS.purple, fontSize: 22, fontWeight: '800' },
  sub: { color: COLORS.muted, fontSize: 13 },
  pills: { flexDirection: 'row', gap: 8, marginTop: 2 },
  pill: { borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7, backgroundColor: COLORS.ivory, borderWidth: 1, borderColor: COLORS.border },
  pillActive: { backgroundColor: COLORS.magenta, borderColor: COLORS.magenta },
  pillText: { color: COLORS.purple, fontSize: 12, fontWeight: '600' },
  pillTextActive: { color: COLORS.white },
  scroll: { flex: 1 },
  input: { backgroundColor: COLORS.white, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: COLORS.border },
  btnPrimary: { flex: 1, backgroundColor: COLORS.magenta, borderRadius: 24, paddingVertical: 12, alignItems: 'center' },
  btnPrimaryText: { color: COLORS.white, fontWeight: '700' },
  btnSecondary: { flex: 1, borderWidth: 1, borderColor: COLORS.purple, borderRadius: 24, paddingVertical: 12, alignItems: 'center' },
  btnSecondaryText: { color: COLORS.purple, fontWeight: '700' },
  msg: { color: COLORS.magenta, fontSize: 13, fontWeight: '600', textAlign: 'center' },
});
