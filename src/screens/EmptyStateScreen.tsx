import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Header, Placeholder, Screen, SearchBar, TabBar, c } from '../components/ui';
import type { NavProps } from '../navigation';

const FILTERS = ['To do', 'In progress', 'Finished'];

let saved: { name: string; status: string }[] = [];

export default function EmptyStateScreen({ go }: NavProps) {
  const [filter, setFilter] = useState('Finished');
  const [projects, setProjects] = useState(saved);
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState('');

  const update = (list: typeof saved) => {
    saved = list;
    setProjects(list);
  };

  const start = () => {
    update([...projects, { name: `Project ${projects.length + 1}`, status: 'To do' }]);
    setFilter('To do');
    setQuery('');
  };

  // нажатие переводит проект на следующий этап, после Finished открывается отзыв
  const move = (name: string, status: string) => {
    if (status === 'Finished') return go('feedback');
    const next = FILTERS[FILTERS.indexOf(status) + 1];
    update(projects.map((p) => (p.name === name ? { ...p, status: next } : p)));
  };

  const shown = projects.filter(
    (p) => p.status === filter && p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Screen>
      <Header
        title="Projects"
        right={
          <Pressable onPress={() => { setSearching(!searching); setQuery(''); }} hitSlop={10}>
            <Ionicons name={searching ? 'close' : 'search'} size={20} color={c.primary} />
          </Pressable>
        }
      />
      {searching && (
        <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
          <SearchBar placeholder="Search" value={query} onChangeText={setQuery} autoFocus />
        </View>
      )}
      <View style={s.filters}>
        {FILTERS.map((f) => (
          <Pressable key={f} style={[s.filter, f === filter && s.active]} onPress={() => setFilter(f)}>
            <Text style={s.filterText}>{f}</Text>
          </Pressable>
        ))}
      </View>

      <View style={{ flex: 1, padding: 16 }}>
        {shown.length === 0 ? (
          <View style={s.empty}>
            <Placeholder style={{ width: 90, height: 90, borderRadius: 20 }} />
            <Text style={s.title}>Nothing here. For now.</Text>
            <Text style={s.text}>This is where you’ll find your {filter.toLowerCase()} projects.</Text>
            <Btn title="Start a project" onPress={start} style={{ marginTop: 20, paddingHorizontal: 20 }} />
          </View>
        ) : (
          <>
            {shown.map((p) => (
              <Pressable key={p.name} style={s.row} onPress={() => move(p.name, p.status)}>
                <Text style={s.filterText}>{p.name}</Text>
                <Ionicons name="chevron-forward" size={16} color={c.muted} />
              </Pressable>
            ))}
            <Btn title="Start a project" onPress={start} style={{ marginTop: 10 }} />
          </>
        )}
      </View>

      <TabBar
        active="projects"
        tabs={[
          { key: 'events', label: 'Explore', icon: 'compass' },
          { key: 'projects', label: 'Projects', icon: 'pencil' },
          { key: 'chats', label: 'Inbox', icon: 'mail' },
          { key: 'settings', label: 'Profile', icon: 'person' },
        ]}
        onPress={(k) => {
          if (k === 'events' || k === 'chats' || k === 'settings') go(k);
        }}
      />
    </Screen>
  );
}

const s = StyleSheet.create({
  filters: { flexDirection: 'row', marginHorizontal: 16, padding: 4, borderRadius: 12, backgroundColor: c.light },
  filter: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 10 },
  active: { backgroundColor: '#fff' },
  filterText: { fontSize: 12, color: c.text },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '800', color: c.text, marginTop: 20 },
  text: { fontSize: 12, color: c.muted, textAlign: 'center', marginTop: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', padding: 14, borderRadius: 10, backgroundColor: c.light, marginBottom: 8 },
});