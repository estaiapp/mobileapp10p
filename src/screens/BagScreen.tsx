
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Header, Placeholder, Screen, c } from '../components/ui';
import { BAG } from '../data';
import type { NavProps } from '../navigation';

export default function BagScreen({ go }: NavProps) {
  const [items, setItems] = useState(BAG);

  const changeQty = (id: string, amount: number) => {
    setItems((old) => old.map((item) =>
      item.id === id
        ? { ...item, qty: Math.max(1, item.qty + amount) }
        : item
    ));
  };

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <Screen>
      <Header title="My Bag" onBack={() => go('shop')} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {items.map((item) => (
          <View key={item.id} style={s.item}>
            <Placeholder style={{ width: 82, height: 90, borderRadius: 8 }} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={s.name}>{item.name}</Text>
              <Text style={s.info}>{item.info}</Text>
              <Text style={s.price}>€ {item.price.toFixed(2)}</Text>
              <View style={s.qty}>
                <Pressable onPress={() => changeQty(item.id, -1)}>
                  <Ionicons name="remove-circle-outline" size={20} color={c.primary} />
                </Pressable>
                <Text style={s.qtyText}>{item.qty}</Text>
                <Pressable onPress={() => changeQty(item.id, 1)}>
                  <Ionicons name="add-circle-outline" size={20} color={c.primary} />
                </Pressable>
              </View>
            </View>
            <Pressable onPress={() => setItems((old) => old.filter((x) => x.id !== item.id))}>
              <Ionicons name="close" size={18} color={c.muted} />
            </Pressable>
          </View>
        ))}
      </ScrollView>
      <View style={s.bottom}>
        <View style={s.total}>
          <Text style={s.totalLabel}>Total</Text>
          <Text style={s.totalPrice}>€ {total.toFixed(2)}</Text>
        </View>
        <Btn title="Checkout" onPress={() => go('checkout')} />
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  item: { flexDirection: 'row', marginBottom: 18, alignItems: 'flex-start' },
  name: { fontSize: 12, fontWeight: '700', color: c.text },
  info: { fontSize: 10, color: c.muted, marginTop: 4 },
  price: { fontSize: 12, fontWeight: '800', color: c.text, marginTop: 6 },
  qty: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8 },
  qtyText: { fontSize: 12, color: c.text },
  bottom: { padding: 16, borderTopWidth: 1, borderTopColor: c.border },
  total: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  totalLabel: { fontSize: 13, fontWeight: '700', color: c.text },
  totalPrice: { fontSize: 15, fontWeight: '800', color: c.text },
});
