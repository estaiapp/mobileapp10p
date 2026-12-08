import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, SearchBar, TabBar, c } from '../components/ui';
import { BAG } from '../data';
import type { NavProps } from '../navigation';

export type Product = { id: number; title: string; price: number; thumbnail: string; description: string };

export const shop = {
  product: null as Product | null,
  bag: [] as Product[],
  liked: [] as number[],
  count: BAG.reduce((sum, i) => sum + i.qty, 0),
};

const SECTIONS = [
  { title: 'Perfect for you', key: 'mens-shirts' },
  { title: 'For this summer', key: 'womens-dresses' },
];

export default function ShopHomeScreen({ go }: NavProps) {
  const [data, setData] = useState<Record<string, Product[]>>({});
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState(false);
  const [favorites, setFavorites] = useState(false);
  const [more, setMore] = useState('');
  const [slide, setSlide] = useState(1);
  const [tab, setTab] = useState('explore');
  const [error, setError] = useState('');

  // API: загружаем товары
  useEffect(() => {
    SECTIONS.forEach(({ key }) => {
      fetch(`https://dummyjson.com/products/category/${key}`)
        .then((res) => res.json())
        .then((json) => setData((old) => ({ ...old, [key]: json.products })))
        .catch(() => setError('Network error'));
    });
  }, []);

  const open = (p: Product) => {
    shop.product = p;
    go('product');
  };

  const filter = (list: Product[] = []) =>
    list.filter((p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) &&
      (!favorites || shop.liked.includes(p.id))
    );

  const count = shop.count + shop.bag.length;

  return (
    <Screen>
      <View style={s.top}>
        <Pressable onPress={() => { setSearch(!search); setQuery(''); }} hitSlop={10}>
          <Ionicons name="search" size={22} color={c.text} />
        </Pressable>
        <View style={{ flex: 1 }} />
        <Pressable onPress={() => setFavorites(!favorites)} hitSlop={10}>
          <Ionicons name={favorites ? 'heart' : 'heart-outline'} size={23} color={c.text} />
        </Pressable>
        <Pressable onPress={() => go('bag')} hitSlop={10} style={{ marginLeft: 14 }}>
          <Ionicons name="bag-outline" size={23} color={c.text} />
          <View style={s.badge}><Text style={s.badgeText}>{count}</Text></View>
        </Pressable>
      </View>
      {search && (
        <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
          <SearchBar placeholder="Search" value={query} onChangeText={setQuery} autoFocus />
        </View>
      )}

      <ScrollView style={{ flex: 1 }}>
        {tab === 'explore' && (
          <Pressable style={s.banner} onPress={() => setSlide((slide + 1) % 5)}>
            <Ionicons name="image-outline" size={30} color="#B7CCF5" />
            <View style={s.dots}>
              {[0, 1, 2, 3, 4].map((i) => (
                <View key={i} style={[s.dot, i === slide && { backgroundColor: c.primary }]} />
              ))}
            </View>
          </Pressable>
        )}
        {error ? <Text style={s.note}>{error}</Text> : null}
        {tab === 'stores' && <Text style={s.note}>ALT Store, Almaty · 10:00–20:00</Text>}

        {tab === 'categories' && SECTIONS.map((sec) => (
          <Pressable key={sec.key} style={s.category} onPress={() => { setMore(sec.key); setTab('explore'); }}>
            <Text style={s.heading}>{sec.title}</Text>
            <Ionicons name="chevron-forward" size={16} color={c.muted} />
          </Pressable>
        ))}

        {tab === 'explore' && SECTIONS.map((sec) => (
          <View key={sec.key}>
            <View style={s.row}>
              <Text style={s.heading}>{sec.title}</Text>
              <Text style={s.more} onPress={() => setMore(more === sec.key ? '' : sec.key)}>
                {more === sec.key ? 'See less' : 'See more'}
              </Text>
            </View>
            <ScrollView
              horizontal={more !== sec.key}
              scrollEnabled={more !== sec.key}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={[s.cards, more === sec.key && { flexWrap: 'wrap', flexDirection: 'row' }]}
            >
              {filter(data[sec.key]).map((p) => (
                <Pressable key={p.id} style={s.card} onPress={() => open(p)}>
                  <Image source={{ uri: p.thumbnail }} style={s.image} />
                  <View style={{ padding: 10 }}>
                    <Text style={s.name} numberOfLines={1}>{p.title}</Text>
                    <Text style={s.price}>€ {p.price.toFixed(2)}</Text>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        ))}
      </ScrollView>

      <TabBar
        active={tab}
        tabs={[
          { key: 'explore', label: 'Explore', icon: 'compass' },
          { key: 'categories', label: 'Categories', icon: 'grid' },
          { key: 'stores', label: 'Stores', icon: 'storefront' },
          { key: 'profile', label: 'Profile', icon: 'person' },
        ]}
        onPress={(k) => (k === 'profile' ? go('settings') : setTab(k))}
      />
    </Screen>
  );
}

const s = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, height: 48 },
  badge: { position: 'absolute', right: -6, bottom: -4, minWidth: 15, height: 15, borderRadius: 8, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 8, fontWeight: '700' },
  banner: { height: 160, backgroundColor: c.soft, alignItems: 'center', justifyContent: 'center' },
  dots: { position: 'absolute', bottom: 12, flexDirection: 'row', gap: 6 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#B7CCF5' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingBottom: 10 },
  heading: { fontSize: 13, fontWeight: '800', color: c.text },
  more: { fontSize: 11, fontWeight: '700', color: c.primary },
  cards: { paddingHorizontal: 12, gap: 8 },
  card: { width: 140, borderRadius: 12, overflow: 'hidden', backgroundColor: c.light },
  image: { height: 90, backgroundColor: c.soft },
  name: { fontSize: 10, color: c.text },
  price: { fontSize: 11, fontWeight: '800', color: c.text, marginTop: 3 },
  category: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: c.border },
  note: { textAlign: 'center', color: c.muted, margin: 20 },
});