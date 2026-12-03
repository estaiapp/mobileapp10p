
import { StyleSheet, Text, View } from 'react-native';
import { Header, MapCanvas, Screen, c } from '../components/ui';
import type { NavProps } from '../navigation';

export default function MapScreen({ go }: NavProps) {
  return (
    <Screen>
      <Header
        onBack={() => go('events')}
        title=""
        right={<Text style={s.results}>291 results</Text>}
      />
      <View style={s.titleBox} pointerEvents="none">
        <Text style={s.city}>Recife</Text>
        <Text style={s.dates}>Mar 12 – Mar 15</Text>
      </View>
      <MapCanvas style={{ flex: 1 }} onPin={() => go('mapDetail')} />
    </Screen>
  );
}

const s = StyleSheet.create({
  results: { fontSize: 10, color: c.muted },
  titleBox: { position: 'absolute', top: 6, left: 46, zIndex: 2 },
  city: { fontSize: 14, fontWeight: '800', color: c.text },
  dates: { fontSize: 10, color: c.muted },
});
