import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Header, MapCanvas, Screen, c } from '../components/ui';
import type { NavProps } from '../navigation';

// выбранный пин для экрана с деталями
export const map = { pin: 0 };

export default function MapScreen({ go }: NavProps) {
  const [temp, setTemp] = useState('');

  // API: погода в городе Recife
  useEffect(() => {
    fetch('https://api.open-meteo.com/v1/forecast?latitude=-8.05&longitude=-34.9&current=temperature_2m')
      .then((res) => res.json())
      .then((data) => setTemp(` · ${Math.round(data.current.temperature_2m)}°C`))
      .catch(() => console.log('Ошибка загрузки'));
  }, []);

  const open = (i: number) => {
    map.pin = i;
    go('mapDetail');
  };

  return (
    <Screen>
      <Header
        onBack={() => go('events')}
        title=""
        right={<Text style={s.results}>291 results</Text>}
      />
      <View style={s.titleBox} pointerEvents="none">
        <Text style={s.city}>Recife</Text>
        <Text style={s.dates}>Mar 12 – Mar 15{temp}</Text>
      </View>
      <MapCanvas style={{ flex: 1 }} onPin={open} />
    </Screen>
  );
}

const s = StyleSheet.create({
  results: { fontSize: 10, color: c.muted },
  titleBox: { position: 'absolute', top: 6, left: 46, zIndex: 2 },
  city: { fontSize: 14, fontWeight: '800', color: c.text },
  dates: { fontSize: 10, color: c.muted },
});