import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Btn } from '../components/ui';
import type { NavProps } from '../navigation';
import { colors } from '../theme';

const SLIDES = [
  {
    title: 'Create a prototype in just a few minutes',
    text: 'Enjoy these pre-made components and worry only about creating the best product ever.',
  },
  {
    title: 'Chat with your team',
    text: 'Send messages and discuss your projects in one place.',
  },
  {
    title: 'Shop and discover events',
    text: 'Find products, buy tickets and explore places on the map.',
  },
];

export default function OnboardingScreen({ go }: NavProps) {
  const [page, setPage] = useState(0);

  const next = () => {
    if (page < SLIDES.length - 1) return setPage(page + 1);
    go('interests');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.imageBox}>
        <Text style={styles.imageIcon}>🖼️</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.dots}>
          {SLIDES.map((slide, i) => (
            <Pressable key={slide.title} onPress={() => setPage(i)} hitSlop={6}>
              <View style={[styles.dot, i === page && styles.dotActive]} />
            </Pressable>
          ))}
        </View>

        <Text style={styles.title}>{SLIDES[page].title}</Text>
        <Text style={styles.subtitle}>{SLIDES[page].text}</Text>

        <View style={{ flex: 1 }} />
        <Btn title="Next" onPress={next} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  imageBox: { flex: 1.4, backgroundColor: colors.placeholder, alignItems: 'center', justifyContent: 'center' },
  imageIcon: { fontSize: 40, opacity: 0.4 },
  content: { flex: 1, padding: 16, paddingTop: 24 },
  dots: { flexDirection: 'row', gap: 6, marginBottom: 16 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.border },
  dotActive: { backgroundColor: colors.primary },
  title: { fontSize: 24, fontWeight: '800', color: colors.text, marginBottom: 12 },
  subtitle: { fontSize: 13, color: colors.muted, lineHeight: 19 },
});