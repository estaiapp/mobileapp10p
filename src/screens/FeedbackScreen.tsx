import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Chip, Header, Screen, c } from '../components/ui';
import type { NavProps } from '../navigation';

const LIKED = ['EASY TO USE', 'COMPLETE', 'HELPFUL', 'CONVENIENT', 'LOOKS GOOD'];
const IMPROVE = ['COULD HAVE MORE COMPONENTS', 'COMPLEX', 'NOT INTERACTIVE', 'ONLY ENGLISH'];

export default function FeedbackScreen({ go }: NavProps) {
  const [rating, setRating] = useState(4);
  const [liked, setLiked] = useState<string[]>(['HELPFUL', 'CONVENIENT']);
  const [improve, setImprove] = useState<string[]>(['ONLY ENGLISH']);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const submit = () => {
    if (loading) return;
    setError('');
    setLoading(true);

    // API: отправляем отзыв на тестовый сервер
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating, liked, improve, note }),
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        go('search');
      })
      .catch(() => {
        setError('Network error');
        setLoading(false);
      });
  };

  return (
    <Screen>
      <Header onBack={() => go('empty')} title="Feedback" />
      <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <Text style={s.title}>Your project is finished.</Text>
        <Text style={s.sub}>How would you rate the prototyping kit?</Text>
        <View style={{ flexDirection: 'row', gap: 2, marginTop: 8 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable key={n} onPress={() => setRating(n)}>
              <Ionicons name={n <= rating ? 'star' : 'star-outline'} size={22} color={c.primary} />
            </Pressable>
          ))}
        </View>

        <Text style={s.q}>What did you like about it?</Text>
        <View style={s.wrap}>
          {LIKED.map((l) => <Chip key={l} label={l} active={liked.includes(l)} onPress={() => toggle(liked, setLiked, l)} />)}
        </View>

        <Text style={s.q}>What could be improved?</Text>
        <View style={s.wrap}>
          {IMPROVE.map((l) => <Chip key={l} label={l} active={improve.includes(l)} onPress={() => toggle(improve, setImprove, l)} />)}
        </View>

        <Text style={s.q}>Anything else?</Text>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="Tell us everything."
          placeholderTextColor={c.muted}
          multiline
          textAlignVertical="top"
          style={s.area}
        />
        {error ? <Text style={s.error}>{error}</Text> : null}
        <Btn title={loading ? 'Loading...' : 'Submit'} onPress={submit} style={{ marginTop: 24 }} />
      </ScrollView>
    </Screen>
  );
}

const s = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '800', color: c.text },
  sub: { fontSize: 12, color: c.muted, marginTop: 4 },
  q: { fontSize: 12, fontWeight: '800', color: c.text, marginTop: 26, marginBottom: 10 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
  area: { height: 100, borderWidth: 1, borderColor: c.border, borderRadius: 10, padding: 12, fontSize: 13, color: c.text },
  error: { color: 'red', fontSize: 12, marginTop: 10 },
});