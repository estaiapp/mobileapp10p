
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Placeholder, Screen, SearchBar, c } from '../components/ui';
import { PRODUCTS } from '../data';
import type { NavProps } from '../navigation';

export default function SearchResultsScreen({ go }: NavProps) {
  return (
    <Screen>
      <View style={{ padding: 16, paddingBottom: 8 }}>
        <SearchBar defaultValue="Shoes" onFocus={() => go('search')} />
      </View>
      <View style={s.bar}>
        <Pressable style={s.btn}>
          <Ionicons name="swap-vertical" size={14} color={c.text} />
          <Text style={s.btnText}>Sort</Text>
          <Ionicons name="chevron-down" size={12} color={c.muted} />
        </Pressable>
        <Pressable style={s.btn} onPress={() => go('filter')}>
          <Ionicons name="options-outline" size={14} color={c.text} />
          <Text style={s.btnText}>Filter</Text>
          <View style={s.count}><Text style={s.countText}>2</Text></View>
        </Pressable>
      </View>
      <FlatList
        data={PRODUCTS}
        numColumns={2}
        keyExtractor={(p) => p.id}
        contentContainerStyle={{ padding: 12 }}
        columnWrapperStyle={{ gap: 10 }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <Pressable style={s.card} onPress={() => go('product')}>
            <Placeholder style={{ height: 110 }} />
            <View style={{ padding: 10 }}>
              <Text style={s.name}>{item.name}</Text>
              <Text style={s.price}>€ {item.price.toFixed(2)}</Text>
            </View>
          </Pressable>
        )}
      />
    </Screen>
  );
}

const s = StyleSheet.create({
  bar: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 8 },
  btn: { flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 18, backgroundColor: c.light, paddingHorizontal: 14, height: 34 },
  btnText: { fontSize: 12, color: c.text },
  count: { width: 18, height: 18, borderRadius: 9, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center' },
  countText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  card: { flex: 1, backgroundColor: c.light, borderRadius: 10, overflow: 'hidden' },
  name: { fontSize: 11, color: c.text },
  price: { fontSize: 12, fontWeight: '800', color: c.text, marginTop: 4 },
});
