import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, Btn, Header, MapCanvas, Placeholder, Screen, c } from '../components/ui';
import { map } from './MapScreen';
import type { NavProps } from '../navigation';

export default function MapDetailScreen({ go }: NavProps) {
  const [pin, setPin] = useState(map.pin);
  const [more, setMore] = useState(false);
  const [host, setHost] = useState('Karen Roe');

  // API: загружаем хозяина квартиры
  useEffect(() => {
    let active = true;
    fetch(`https://jsonplaceholder.typicode.com/users/${(pin % 10) + 1}`)
      .then((res) => res.json())
      .then((user) => active && setHost(user.name))
      .catch(() => console.log('Ошибка загрузки'));
    return () => {
      active = false;
    };
  }, [pin]);

  const select = (i: number) => {
    map.pin = i;
    setPin(i);
    setMore(false);
  };

  return (
    <Screen>
      <Header onBack={() => go('map')} title="" right={<Text style={s.results}>291 results</Text>} />
      <View style={s.titleBox} pointerEvents="none">
        <Text style={s.city}>Recife</Text>
        <Text style={s.dates}>Mar 12 – Mar 15</Text>
      </View>
      <MapCanvas style={{ height: 230 }} selected={pin} onPin={select} />
      <ScrollView style={s.sheet}>
        <Placeholder style={{ height: 130 }} />
        <View style={{ padding: 16 }}>
          <Text style={s.title}>Great Apartment</Text>
          <Text style={s.price}>€ {(150 + pin * 10).toFixed(2)}</Text>
          <Text style={s.cap}>ABOUT</Text>
          <Text style={s.desc}>Perfect flat for 4 people. Peaceful and good location, close to bus stops and many restaurants.</Text>
          <Text style={s.cap}>HOSTED BY</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Avatar size={24} />
            <View>
              <Text style={s.host}>{host}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
                <Ionicons name="star" size={10} color={c.primary} />
                <Text style={s.rate}>4.8</Text>
              </View>
            </View>
          </View>
          {more && (
            <Text style={[s.desc, { marginTop: 14 }]}>2 bedrooms · 1 bathroom · Wi-Fi · Check-in after 14:00</Text>
          )}
          <Btn title={more ? 'Hide details' : 'See details'} outline onPress={() => setMore(!more)} style={{ marginTop: 18 }} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const s = StyleSheet.create({
  results: { fontSize: 10, color: c.muted },
  titleBox: { position: 'absolute', top: 6, left: 46, zIndex: 2 },
  city: { fontSize: 14, fontWeight: '800', color: c.text },
  dates: { fontSize: 10, color: c.muted },
  sheet: { flex: 1, backgroundColor: '#fff', borderTopLeftRadius: 16, borderTopRightRadius: 16, marginTop: -14 },
  title: { fontSize: 15, fontWeight: '800', color: c.text },
  price: { fontSize: 13, color: c.text, marginTop: 4 },
  cap: { fontSize: 9, fontWeight: '800', color: c.muted, marginTop: 16, marginBottom: 6 },
  desc: { fontSize: 11, color: c.muted, lineHeight: 16 },
  host: { fontSize: 11, fontWeight: '700', color: c.text },
  rate: { fontSize: 10, color: c.muted },
});