
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Chip, Placeholder, Screen, c } from '../components/ui';
import type { NavProps } from '../navigation';

const CATS = ['ALL EVENTS', 'CONCERTS', 'TECHNOLOGY', 'SPORTS'];
const NEAR = [
  { name: 'Maroon 5', place: 'Recife, Brazil' },
  { name: 'Alicia Keys', place: 'Olinda, Brazil' }
];
const MINE = [
  { name: 'Alicia Keys', place: 'Olinda, Brazil' },
  { name: 'Michael Jackson', place: 'Recife, Brazil' }
];

function Head({ title }: { title: string }) {
  return (
    <View style={s.head}>
      <Text style={s.headTitle}>{title}</Text>
      <Text style={s.more}>See more</Text>
    </View>
  );
}

export default function EventsScreen({ go }: NavProps) {
  const [cat, setCat] = useState('CONCERTS');

  return (
    <Screen>
      <ScrollView>
        <View style={{ padding: 16 }}>
          <Pressable onPress={() => go('map')}>
            <Ionicons name="search" size={22} color={c.text} />
          </Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
          {CATS.map((t) => (
            <Chip key={t} label={t} active={cat === t} onPress={() => setCat(t)} />
          ))}
        </ScrollView>

        <Head title="Near you" />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}>
          {NEAR.map((e) => (
            <View key={e.name} style={s.card}>
              <View>
                <Placeholder style={{ height: 100, borderRadius: 8 }} />
                <View style={s.date}>
                  <Text style={s.dateText}>MAR 05</Text>
                </View>
              </View>
              <Text style={s.evName}>{e.name}</Text>
              <Text style={s.evPlace}>{e.place}</Text>
              <Btn title="Buy tickets" outline style={{ height: 34, marginTop: 10 }} />
            </View>
          ))}
        </ScrollView>

        <Head title="Your events" />

        {MINE.map((e) => (
          <Pressable key={e.name} style={s.mine} onPress={() => go('map')}>
            <Placeholder style={{ width: 46, height: 46, borderRadius: 8 }} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={s.evName}>{e.name}</Text>
              <Text style={s.evPlace}>{e.place}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={c.muted} />
          </Pressable>
        ))}

        <Head title="Selling out" />
        <View style={{ paddingHorizontal: 16 }}>
          <Placeholder style={{ height: 100, borderRadius: 8 }} />
        </View>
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
});
