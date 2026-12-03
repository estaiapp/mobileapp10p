
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Header, Placeholder, Screen, TabBar, c } from '../components/ui';
import type { NavProps } from '../navigation';

const SEGMENTS = ['To do', 'In progress', 'Finished'];

export default function EmptyStateScreen({ go }: NavProps) {
  const [seg, setSeg] = useState('Finished');

  return (
    <Screen>
      <Header title="Projects" right={<Ionicons name="search" size={20} color={c.primary} />} />
      <View style={s.segments}>
        {SEGMENTS.map((t) => (
          <Pressable key={t} onPress={() => setSeg(t)} style={[s.seg, seg === t && s.segActive]}>
            <Text style={[s.segText, seg === t && { color: c.text }]}>{t}</Text>
          </Pressable>
        ))}
      </View>
      <View style={s.center}>
        <Placeholder style={{ width: 84, height: 84, borderRadius: 16 }} />
        <Text style={s.title}>Nothing here. For now.</Text>
        <Text style={s.sub}>This is where you’ll find your{'\n'}{seg.toLowerCase()} projects.</Text>
        <Btn title="Start a project" onPress={() => go('feedback')} style={{ paddingHorizontal: 20, height: 40, marginTop: 18 }} />
      </View>
      <TabBar
        active="projects"
        tabs={[
          { key: 'explore', label: 'Explore', icon: 'compass-outline' },
          { key: 'projects', label: 'Projects', icon: 'pencil' },
          { key: 'inbox', label: 'Inbox', icon: 'mail-outline' },
          { key: 'profile', label: 'Profile', icon: 'person-outline' },
        ]}
        onPress={(k) => k === 'explore' && go('shop')}
      />
    </Screen>
  );
}

const s = StyleSheet.create({
  segments: { flexDirection: 'row', marginHorizontal: 16, backgroundColor: c.light, borderRadius: 10, padding: 3 },
  seg: { flex: 1, alignItems: 'center', paddingVertical: 7, borderRadius: 8 },
  segActive: { backgroundColor: '#fff' },
  segText: { fontSize: 11, fontWeight: '700', color: c.muted },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 15, fontWeight: '800', color: c.text, marginTop: 18 },
  sub: { fontSize: 12, color: c.muted, textAlign: 'center', marginTop: 8 },
});
