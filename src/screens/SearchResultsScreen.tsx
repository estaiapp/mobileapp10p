import { useEffect, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, SearchBar, c } from '../components/ui';
import { search } from './SearchScreen';
import { Product, shop } from './ShopHomeScreen';
import type { NavProps } from '../navigation';

// эти значения будет менять экран фильтра
export const filters = { max: 100000, count: 0 };

const SORTS = ['Sort', 'Price: low', 'Price: high'];

export default function SearchResultsScreen({ go }: NavProps) {
  const [items, setItems] = useState<Product[]>([]);
  const [sort, setSort] = useState(0);
  const [status, setStatus] = useState('Loading...');
  const query = search.query || 'Shoes';

  // API: поиск товаров
  useEffect(() => {
    fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`)
      .then((res) => res.json())
      .then((data) => {
        setItems(data.products);
        setStatus('Nothing found');
      })
      .catch(() => setStatus('Network error'));
  }, [query]);

  const shown = items.filter((p) => p.price <= filters.max);
  if (sort === 1) shown.sort((a, b) => a.price - b.price);
  if (sort === 2) shown.sort((a, b) => b.price - a.price);

  const open = (p: Product) => {
    shop.product = p;
    go('product');
  };

  return (
    <Screen>
      <View style={{ padding: 16, paddingBottom: 8 }}>
        <SearchBar value={query} onFocus={() => go('search')} />
      </View>
      <View style={s.bar}>
        <Pressable style={s.btn} onPress={() => setSort((sort + 1) % SORTS.length)}>
          <Ionicons name="swap-vertical" size={14} color={c.text} />
          <Text style={s.btnText}>{SORTS[sort]}</Text>
          <Ionicons name="chevron-down" size={12} color={c.muted} />
        </Pressable>
        <Pressable style={s.btn} onPress={() => go('filter')}>
          <Ionicons name="options-outline" size={14} color={c.text} />
          <Text style={s.btnText}>Filter</Text>
          {filters.count > 0 && (
            <View style={s.count}><Text style={s.countText}>{filters.count}</Text></View>
          )}
        </Pressable>
      </View>
      <FlatList
        data={shown}
        numColumns={2}
        keyExtractor={(p) => String(p.id)}
        contentContainerStyle={{ padding: 12 }}
        columnWrapperStyle={{ gap: 10 }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={<Text style={s.status}>{status}</Text>}
        renderItem={({ item }) => (
          <Pressable style={s.card} onPress={() => open(item)}>
            <Image source={{ uri: item.thumbnail }} style={s.image} />
            <View style={{ padding: 10 }}>
              <Text style={s.name} numberOfLines={1}>{item.title}</Text>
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
  card: { width: '48.5%', backgroundColor: c.light, borderRadius: 10, overflow: 'hidden' },
  image: { height: 110, backgroundColor: c.soft },
  name: { fontSize: 11, color: c.text },
  price: { fontSize: 12, fontWeight: '800', color: c.text, marginTop: 4 },
  status: { textAlign: 'center', color: c.muted, marginTop: 30 },
});