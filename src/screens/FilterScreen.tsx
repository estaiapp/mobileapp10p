import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Chip, Screen, c } from '../components/ui';
import { filters } from './SearchResultsScreen';
import type { NavProps } from '../navigation';

const OPTIONS: Record<string, string[]> = {
  'Category': ['Shoes', 'Shirts', 'Dresses', 'Bags'],
  'Price Range': ['Up to €20', 'Up to €50', 'Up to €100'],
  'Color': ['BLACK', 'WHITE', 'GREY', 'YELLOW', 'BLUE', 'PURPLE', 'GREEN', 'RED', 'PINK', 'ORANGE', 'GOLD', 'SILVER'],
  'Size': ['XS', 'S', 'M', 'L', 'XL'],
  'Customer Review': ['3★ and up', '4★ and up'],
};

let saved: Record<string, string> = {};

export default function FilterScreen({ go }: NavProps) {
  const [open, setOpen] = useState('Color');
  const [chosen, setChosen] = useState(saved);

  const pick = (section: string, value: string) =>
    setChosen({ ...chosen, [section]: chosen[section] === value ? '' : value });

  const apply = () => {
    saved = chosen;
    const price = chosen['Price Range'];
    filters.max = price ? Number(price.split('€')[1]) : 100000;
    filters.count = Object.values(chosen).filter(Boolean).length;
    go('results');
  };

  return (
    <Screen>
      <View style={s.header}>
        <Text style={s.link} onPress={() => go('results')}>Cancel</Text>
        <Text style={s.title}>Filter</Text>
        <Text style={s.link} onPress={() => setChosen({})}>Clear All</Text>
      </View>
      <ScrollView style={{ flex: 1 }}>
        {Object.keys(OPTIONS).map((sec) => {
          const isOpen = open === sec;
          return (
            <View key={sec} style={s.section}>
              <Pressable style={s.row} onPress={() => setOpen(isOpen ? '' : sec)}>
                <Text style={s.rowText}>{sec}</Text>
                {chosen[sec] ? (
                  <View style={s.badge}><Text style={s.badgeText}>1</Text></View>
                ) : (
                  <Ionicons name={isOpen ? 'chevron-up' : 'chevron-down'} size={16} color={c.muted} />
                )}
              </Pressable>
              {isOpen && (
                <View style={s.chips}>
                  {OPTIONS[sec].map((value) => (
                    <Chip key={value} label={value} active={chosen[sec] === value} onPress={() => pick(sec, value)} />
                  ))}
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
      <View style={{ padding: 16 }}>
        <Btn title="Apply Filters" onPress={apply} />
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 48, paddingHorizontal: 16 },
  title: { fontSize: 15, fontWeight: '700', color: c.text },
  link: { color: c.primary, fontSize: 12, fontWeight: '600' },
  section: { marginHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#EEF0F4' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16 },
  rowText: { fontSize: 13, fontWeight: '600', color: c.text },
  badge: { width: 20, height: 20, borderRadius: 10, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', paddingBottom: 12 },
});