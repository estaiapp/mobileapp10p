
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Field, Placeholder, Screen, c } from '../components/ui';
import type { NavProps } from '../navigation';

export default function LoginScreen({ go }: NavProps) {
  return (
    <Screen>
      <ScrollView>
        <Placeholder style={{ height: 240 }} />
        <View style={s.body}>
          <Text style={s.title}>Welcome!</Text>
          <Field placeholder="Email Address" keyboardType="email-address" autoCapitalize="none" />
          <Field placeholder="Password" secure />
          <Text style={s.link}>Forgot password?</Text>
          <Btn title="Login" onPress={() => go('settings')} style={{ marginTop: 18 }} />
          <Text style={s.member}>
            Not a member?{' '}
            <Text style={s.link} onPress={() => go('signup')}>Register now</Text>
          </Text>
          <View style={s.line} />
          <Text style={s.or}>Or continue with</Text>
          <View style={s.socials}>
            <Pressable style={[s.circle, { backgroundColor: '#E8283C' }]}>
              <Text style={s.g}>G</Text>
            </Pressable>
            <Pressable style={[s.circle, { backgroundColor: '#111' }]}>
              <Ionicons name="logo-apple" size={18} color="#fff" />
            </Pressable>
            <Pressable style={[s.circle, { backgroundColor: c.primary }]}>
              <Ionicons name="logo-facebook" size={18} color="#fff" />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

const s = StyleSheet.create({
  body: { padding: 24 },
  title: { fontSize: 24, fontWeight: '800', color: c.text, marginBottom: 20 },
  link: { color: c.primary, fontSize: 12, fontWeight: '600' },
  member: { textAlign: 'center', marginTop: 14, fontSize: 12, color: c.text },
  line: { height: 1, backgroundColor: c.border, marginTop: 20 },
  or: { textAlign: 'center', color: c.muted, fontSize: 12, marginVertical: 14 },
  socials: { flexDirection: 'row', justifyContent: 'center', gap: 14 },
  circle: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  g: { color: '#fff', fontWeight: '800' },
});
