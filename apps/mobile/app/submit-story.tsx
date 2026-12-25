import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { apiRequest } from '../src/lib/api';
import { COLORS } from '../src/theme/tokens';

const CATEGORIES = ['NEWS', 'CONVERSATION', 'PERSPECTIVE', 'UNFILTERED'];

export default function SubmitStoryScreen() {
  const [submitterName, setSubmitterName] = useState('');
  const [submitterEmail, setSubmitterEmail] = useState('');
  const [category, setCategory] = useState('NEWS');
  const [language, setLanguage] = useState<'en' | 'te'>('en');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [refId, setRefId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    if (!submitterName.trim() || !submitterEmail.trim() || !title.trim() || !body.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    setError(null);
    const res = await apiRequest<{ id: string }>('/submissions', {
      method: 'POST',
      body: JSON.stringify({ submitterName, submitterEmail, title, body, language, category }),
    });
    if (res.success) {
      setRefId(res.data?.id ?? `PTM-${Date.now().toString(36).toUpperCase()}`);
      setTitle('');
      setBody('');
    } else {
      setError(res.error?.message ?? 'Submission failed.');
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={styles.title}>Submit Your Story</Text>
      <Text style={styles.sub}>
        Share local reports or community stories for editorial review.
      </Text>

      {refId ? (
        <View style={styles.confirmBox}>
          <Text style={styles.confirmTitle}>Submission Received</Text>
          <Text style={styles.confirmSub}>Reference: {refId} · Status: Pending Review</Text>
        </View>
      ) : null}

      <TextInput style={styles.input} placeholder="Your Name" value={submitterName} onChangeText={setSubmitterName} />
      <TextInput
        style={styles.input}
        placeholder="Your Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={submitterEmail}
        onChangeText={setSubmitterEmail}
      />

      <View style={styles.pills}>
        {CATEGORIES.map((c) => (
          <TouchableOpacity
            key={c}
            onPress={() => setCategory(c)}
            style={[styles.pill, category === c && styles.pillActive]}
          >
            <Text style={[styles.pillText, category === c && styles.pillTextActive]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.pills}>
        {(['en', 'te'] as const).map((l) => (
          <TouchableOpacity
            key={l}
            onPress={() => setLanguage(l)}
            style={[styles.pill, language === l && styles.pillActive]}
          >
            <Text style={[styles.pillText, language === l && styles.pillTextActive]}>
              {l === 'en' ? 'English' : 'తెలుగు'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput style={styles.input} placeholder="Story Headline" value={title} onChangeText={setTitle} />
      <TextInput
        style={[styles.input, { height: 140, textAlignVertical: 'top' }]}
        placeholder="Write your story..."
        multiline
        value={body}
        onChangeText={setBody}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
        <Text style={styles.btnText}>Submit to Editorial Desk</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.ivory },
  title: { color: COLORS.purple, fontSize: 24, fontWeight: '800' },
  sub: { color: COLORS.muted, fontSize: 13 },
  confirmBox: { backgroundColor: COLORS.purple, borderRadius: 12, padding: 14 },
  confirmTitle: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
  confirmSub: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },
  input: { backgroundColor: COLORS.white, borderRadius: 10, padding: 12, borderWidth: 1, borderColor: COLORS.border },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: { borderRadius: 18, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  pillActive: { backgroundColor: COLORS.magenta, borderColor: COLORS.magenta },
  pillText: { color: COLORS.purple, fontSize: 11, fontWeight: '700' },
  pillTextActive: { color: COLORS.white },
  error: { color: COLORS.magenta, fontSize: 12, fontWeight: '600' },
  btn: { backgroundColor: COLORS.magenta, borderRadius: 24, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  btnText: { color: COLORS.white, fontWeight: '700' },
});
