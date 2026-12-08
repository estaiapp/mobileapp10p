import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Header, Placeholder, Screen, c } from '../components/ui';
import { BAG } from '../data';
import { shop } from './ShopHomeScreen';
import type { NavProps } from '../navigation';

type Item = (typeof BAG)[number] & { image?: string };

export const bag: { items: Item[] } = { items: BAG };

const load = () => {
  shop.bag.splice(0).forEach((p) => {
    bag.items = bag.items.some((i) => i.id === p.title)
      ? bag.items.map((i) => (i.id === p.title ? { ...i, qty: i.qty + 1 } : i))
      : [...bag.items, { id: p.title, name: p.title, info: 'From shop', price: p.price, qty: 1, image: p.thumbnail }];
  });
  return bag.items;
};

export default function BagScreen({ go }: NavProps) {
  const [items, setItems] = useState<Item[]>(load);

  useEffect(() => {
    bag.items = items;
    shop.count = items.reduce((sum, i) => sum + i.qty, 0);
  }, [items]);

  const changeQty = (id: string, amount: number) =>
    setItems((old) => old.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + amount) } : i)));

  const remove = (id: string) => setItems((old) => old.filter((i) => i.id !== id));

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <Screen>
      <Header title="Your bag" onBack={() => go('shop')} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 16 }}>
        {items.map((item) => (
          <View key={item.id} style={s.item}>
            {item.image ? (
              <Image source={{ uri: item.image }} style={s.image} />
            ) : (
              <Placeholder style={s.image} />
            )}
            <View style={{ flex: 1, marginLeft: 12 }}>
              <View style={s.line}>
                <Text style={[s.name, { flex: 1 }]}>{item.name}</Text>
                <Pressable onPress={() => remove(item.id)} hitSlop={10}>
                  <Ionicons name="close" size={16} color={c.muted} />
                </Pressable>
              </View>
              <Text style={s.info}>{item.info}</Text>
              <View style={[s.line, { marginTop: 14 }]}>
                <Pressable onPress={() => changeQty(item.id, -1)} style={s.round}>
                  <Ionicons name="remove" size={14} color={c.primary} />
                </Pressable>
                <Text style={s.qtyText}>{item.qty}</Text>
                <Pressable onPress={() => changeQty(item.id, 1)} style={s.round}>
                  <Ionicons name="add" size={14} color={c.primary} />
                </Pressable>
                <View style={{ flex: 1 }} />
                <Text style={s.name}>€ {(item.price * item.qty).toFixed(2)}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={{ padding: 16 }}>
        <View style={s.total}>
          <Text style={s.info}>Total</Text>
          <Text style={s.totalPrice}>€ {total.toFixed(2)}</Text>
        </View>
        <Btn title="Checkout" onPress={() => items.length > 0 && go('checkout')} />
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  item: { flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.border },
  image: { width: 78, height: 84, borderRadius: 10, backgroundColor: c.soft },
  line: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 12, fontWeight: '700', color: c.text },
  info: { fontSize: 11, color: c.muted, marginTop: 3 },
  round: { width: 22, height: 22, borderRadius: 11, backgroundColor: c.soft, alignItems: 'center', justifyContent: 'center' },
  qtyText: { fontSize: 12, color: c.text, marginHorizontal: 10 },
  total: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  totalPrice: { fontSize: 15, fontWeight: '800', color: c.text },
});