import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, SearchBar, c } from '../components/ui';
import type { NavProps } from '../navigation';

// общие данные для экранов поиска
export const search = { query: '', recent: ['Shoes', 'Jacket', 'Pants'] };

export default function SearchScreen({ go }: NavProps) {
  const [recent, setRecent] = useState(search.recent);
  const [q, setQ] = useState('');

  useEffect(() => {
    search.recent = recent;
  }, [recent]);

  const find = (value: string) => {
    const word = value.trim();
    if (!word) return;
    search.query = word;
    search.recent = [word, ...recent.filter((x) => x !== word)].slice(0, 6);
    go('results');
  };

  return (
    <Screen>
      <View style={{ padding: 16 }}>
        <SearchBar
          placeholder="Search"
          value={q}
          onChangeText={setQ}
          autoFocus
          returnKeyType="search"
          onSubmitEditing={() => find(q)}
        />
      </View>
      <Text style={s.cap}>RECENT SEARCHES</Text>
      {recent.map((r) => (
        <Pressable key={r} style={s.row} onPress={() => find(r)}>
          <Text style={s.text}>{r}</Text>
          <Pressable hitSlop={10} onPress={() => setRecent((l) => l.filter((x) => x !== r))}>
            <Ionicons name="close-circle" size={16} color="#9AA0AD" />
          </Pressable>
        </Pressable>
      ))}
    </Screen>
  );
}

const s = StyleSheet.create({
  cap: { fontSize: 10, fontWeight: '700', color: c.muted, marginHorizontal: 16, marginTop: 6, marginBottom: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 },
  text: { fontSize: 13, color: c.text, fontWeight: '500' },
});