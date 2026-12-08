import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Chip, Placeholder, Screen, SearchBar, c } from '../components/ui';
import type { NavProps } from '../navigation';

const CATS = ['ALL EVENTS', 'CONCERTS', 'TECHNOLOGY', 'SPORTS'];
const NEAR = [
  { name: 'Maroon 5', place: 'Recife, Brazil', cat: 'CONCERTS' },
  { name: 'Alicia Keys', place: 'Olinda, Brazil', cat: 'CONCERTS' },
  { name: 'Tech Summit', place: 'Recife, Brazil', cat: 'TECHNOLOGY' },
  { name: 'City Marathon', place: 'Olinda, Brazil', cat: 'SPORTS' },
];

let tickets = [
  { name: 'Alicia Keys', place: 'Olinda, Brazil' },
  { name: 'Michael Jackson', place: 'Recife, Brazil' },
];

function Head({ title, open, onPress }: { title: string; open: boolean; onPress: () => void }) {
  return (
    <View style={s.head}>
      <Text style={s.headTitle}>{title}</Text>
      <Text style={s.more} onPress={onPress}>{open ? 'See less' : 'See more'}</Text>
    </View>
  );
}

export default function EventsScreen({ go }: NavProps) {
  const [cat, setCat] = useState('CONCERTS');
  const [mine, setMine] = useState(tickets);
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState('');
  const [more, setMore] = useState('');
  const [error, setError] = useState('');

  const match = (name: string) => name.toLowerCase().includes(query.toLowerCase());
  const near = NEAR.filter((e) => (cat === 'ALL EVENTS' || e.cat === cat) && match(e.name));
  const toggle = (key: string) => setMore(more === key ? '' : key);

  const buy = (name: string, place: string) => {
    if (tickets.some((e) => e.name === name)) return;
    setError('');

    // API: отправляем покупку билета на тестовый сервер
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: name }),
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        if (!tickets.some((e) => e.name === name)) tickets = [...tickets, { name, place }];
        setMine(tickets);
      })
      .catch(() => setError('Network error'));
  };

  return (
    <Screen>
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={{ padding: 16 }}>
          <Pressable onPress={() => { setSearching(!searching); setQuery(''); }} hitSlop={10}>
            <Ionicons name={searching ? 'close' : 'search'} size={22} color={c.text} />
          </Pressable>
          {searching && (
            <View style={{ marginTop: 10 }}>
              <SearchBar placeholder="Search" value={query} onChangeText={setQuery} autoFocus />
            </View>
          )}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
          {CATS.map((t) => (
            <Chip key={t} label={t} active={cat === t} onPress={() => setCat(t)} />
          ))}
        </ScrollView>
        {error ? <Text style={s.error}>{error}</Text> : null}

        <Head title="Near you" open={more === 'near'} onPress={() => toggle('near')} />
        <ScrollView
          horizontal={more !== 'near'}
          scrollEnabled={more !== 'near'}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
        >
          {near.map((e) => (
            <View key={e.name} style={[s.card, more === 'near' && { width: '100%' }]}>
              <View>
                <Placeholder style={{ height: 100, borderRadius: 8 }} />
                <View style={s.date}>
                  <Text style={s.dateText}>MAR 05</Text>
                </View>
              </View>
              <Text style={s.evName}>{e.name}</Text>
              <Text style={s.evPlace}>{e.place}</Text>
              <Btn
                title={mine.some((m) => m.name === e.name) ? 'Purchased ✓' : 'Buy tickets'}
                outline
                onPress={() => buy(e.name, e.place)}
                style={{ height: 34, marginTop: 10 }}
              />
            </View>
          ))}
        </ScrollView>

        <Head title="Your events" open={more === 'mine'} onPress={() => toggle('mine')} />
        {(more === 'mine' ? mine : mine.slice(0, 2)).map((e) => (
          <Pressable key={e.name} style={s.mine} onPress={() => go('map')}>
            <Placeholder style={{ width: 46, height: 46, borderRadius: 8 }} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={s.evName}>{e.name}</Text>
              <Text style={s.evPlace}>{e.place}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={c.muted} />
          </Pressable>
        ))}

        <Head title="Selling out" open={more === 'sell'} onPress={() => toggle('sell')} />
        <Pressable style={{ paddingHorizontal: 16 }} onPress={() => go('map')}>
          <Placeholder style={{ height: more === 'sell' ? 200 : 100, borderRadius: 8 }} />
        </Pressable>
        <View style={{ height: 24 }} />
      </ScrollView>
    </Screen>
  );
}

const s = StyleSheet.create({
  head: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, marginTop: 20, marginBottom: 10 },
  headTitle: { fontSize: 13, fontWeight: '800', color: c.text },
  more: { fontSize: 11, color: c.primary, fontWeight: '600' },
  card: { width: 190, backgroundColor: c.light, borderRadius: 10, padding: 8 },
  date: { position: 'absolute', top: 8, right: 8, backgroundColor: c.primary, borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2 },
  dateText: { color: '#fff', fontSize: 9, fontWeight: '700' },
  evName: { fontSize: 12, fontWeight: '700', color: c.text, marginTop: 8 },
  evPlace: { fontSize: 11, color: c.muted, marginTop: 2 },
  mine: { flexDirection: 'row', alignItems: 'center', backgroundColor: c.light, borderRadius: 10, padding: 10, marginHorizontal: 16, marginBottom: 8 },
  error: { color: 'red', fontSize: 12, marginHorizontal: 16 },
});