
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Chip, Screen, c } from '../components/ui';
import type { NavProps } from '../navigation';

const COLORS = ['BLACK', 'WHITE', 'GREY', 'YELLOW', 'BLUE', 'PURPLE', 'GREEN', 'RED', 'PINK', 'ORANGE', 'GOLD', 'SILVER'];
const SECTIONS = ['Category', 'Price Range', 'Color', 'Size', 'Customer Review'];

export default function FilterScreen({ go }: NavProps) {
  const [open, setOpen] = useState<string>('Color');
  const [color, setColor] = useState<string | null>('GREEN');

  return (
    <Screen>
      <View style={s.header}>
        <Text style={s.link} onPress={() => go('results')}>Cancel</Text>
        <Text style={s.title}>Filter</Text>
        <Text style={s.link} onPress={() => setColor(null)}>Clear All</Text>
      </View>
      <ScrollView style={{ flex: 1 }}>
        {SECTIONS.map((sec) => {
          const isOpen = open === sec;
          const badge = sec === 'Category' || (sec === 'Color' && color) ? 1 : 0;
          return (
            <View key={sec} style={s.section}>
              <Pressable style={s.row} onPress={() => setOpen(isOpen ? '' : sec)}>
                <Text style={s.rowText}>{sec}</Text>
                {badge ? (
                  <View style={s.badge}><Text style={s.badgeText}>{badge}</Text></View>
                ) : (
                  <Ionicons name={isOpen ? 'chevron-up' : 'chevron-down'} size={16} color={c.muted} />
                )}
              </Pressable>
              {isOpen && sec === 'Color' && (
                <View style={s.chips}>
                  {COLORS.map((col) => (
                    <Chip key={col} label={col} active={color === col} onPress={() => setColor(color === col ? null : col)} />
                  ))}
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
      <View style={{ padding: 16 }}>
        <Btn title="Apply Filters" onPress={() => go('results')} />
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
