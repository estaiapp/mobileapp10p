
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { SCREENS } from './src/screens';
import type { ScreenName } from './src/navigation';
import { DEV_BAR } from './src/components/ui';

export default function App() {
  const [current, setCurrent] = useState<ScreenName>('onboarding');
  const Current = SCREENS.find((s) => s.name === current)!.component;

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <View style={{ flex: 1, backgroundColor: '#fff' }}>
        {DEV_BAR && (
          <SafeAreaView edges={['top']} style={styles.bar}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 8 }}>
              {SCREENS.map((s) => (
                <Pressable key={s.name} onPress={() => setCurrent(s.name)} style={[styles.pill, s.name === current && styles.pillActive]}>
                  <Text style={[styles.pillText, s.name === current && { color: '#fff' }]}>{s.name}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </SafeAreaView>
        )}
        <View style={{ flex: 1 }}>
          <Current go={setCurrent} />
        </View>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: '#0F1222', paddingBottom: 6 },
  pill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14, backgroundColor: '#23283D', marginRight: 6, marginTop: 6 },
  pillActive: { backgroundColor: '#0066FF' },
  pillText: { color: '#C3CAD6', fontSize: 12, fontWeight: '600' },
});
