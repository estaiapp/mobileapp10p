
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Chip, Placeholder, Screen, c } from '../components/ui';
import type { NavProps } from '../navigation';

const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const COLORS = ['#1A1A1A', '#7A7F89', '#C9CDD5', '#E8EAEE'];

export default function ProductScreen({ go }: NavProps) {
  const [size, setSize] = useState('S');
  const [color, setColor] = useState(0);
  const [liked, setLiked] = useState(false);

  return (
    <Screen>
      <ScrollView>
        <View>
          <Placeholder style={{ height: 260 }} />
          <Pressable style={s.close} onPress={() => go('shop')}>
            <Ionicons name="close" size={24} color={c.text} />
          </Pressable>
        </View>
        <View style={{ padding: 16 }}>
          <View style={s.titleRow}>
            <Text style={s.title}>Amazing T-Shirt</Text>
            <Pressable onPress={() => setLiked((l) => !l)}>
              <Ionicons name={liked ? 'heart' : 'heart-outline'} size={22} color={liked ? '#E5253B' : c.text} />
            </Pressable>
          </View>
          <Text style={s.price}>€ 12.00</Text>
          <Text style={s.desc}>
            The perfect T-shirt for when you want to feel comfortable but still stylish. Amazing for all occasions. Made of 100% cotton fabric in four colours. Its modern style gives a lighter look to the outfit. Perfect for the warmest days.
          </Text>
          <Text style={s.label}>Size</Text>
          <View style={{ flexDirection: 'row' }}>
            {SIZES.map((z) => <Chip key={z} label={z} active={size === z} onPress={() => setSize(z)} />)}
          </View>
          <Text style={s.label}>Color</Text>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            {COLORS.map((col, i) => (
              <Pressable key={col} onPress={() => setColor(i)} style={[s.dot, { backgroundColor: col }, color === i && { borderWidth: 2, borderColor: c.primary }]} />
            ))}
          </View>
        </View>
      </ScrollView>
      <View style={{ padding: 16 }}>
        <Btn title="+  Add to bag" onPress={() => go('bag')} />
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  close: { position: 'absolute', top: 12, left: 12 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 17, fontWeight: '800', color: c.text },
  price: { fontSize: 13, color: c.text, marginTop: 4 },
  desc: { fontSize: 11, lineHeight: 16, color: c.muted, marginTop: 12 },
  label: { fontSize: 12, fontWeight: '800', color: c.text, marginTop: 18, marginBottom: 10 },
  dot: { width: 26, height: 26, borderRadius: 13 },
});
