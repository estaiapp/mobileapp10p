
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, Btn, Header, MapCanvas, Placeholder, Screen, c } from '../components/ui';
import type { NavProps } from '../navigation';

export default function MapDetailScreen({ go }: NavProps) {
  return (
    <Screen>
      <Header onBack={() => go('map')} title="" right={<Text style={s.results}>291 results</Text>} />
      <View style={s.titleBox} pointerEvents="none">
        <Text style={s.city}>Recife</Text>
        <Text style={s.dates}>Mar 12 – Mar 15</Text>
      </View>
      <MapCanvas style={{ height: 230 }} selected={3} onPin={() => {}} />
      <ScrollView style={s.sheet}>
        <Placeholder style={{ height: 130 }} />
        <View style={{ padding: 16 }}>
          <Text style={s.title}>Great Apartment</Text>
          <Text style={s.price}>€ 150.00</Text>
          <Text style={s.cap}>ABOUT</Text>
          <Text style={s.desc}>Perfect flat for 4 people. Peaceful and good location, close to bus stops and many restaurants.</Text>
          <Text style={s.cap}>HOSTED BY</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Avatar size={24} />
            <View>
              <Text style={s.host}>Karen Roe</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
                <Ionicons name="star" size={10} color={c.primary} />
                <Text style={s.rate}>4.8</Text>
              </View>
            </View>
          </View>
          <Btn title="See details" outline style={{ marginTop: 18 }} />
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
