
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Field, Screen, c } from '../components/ui';
import type { NavProps } from '../navigation';

export default function SignUpScreen({ go }: NavProps) {
  const [agree, setAgree] = useState(false);

  return (
    <Screen>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ padding: 24 }} keyboardShouldPersistTaps="handled">
          <Text style={s.title}>Sign up</Text>
          <Text style={s.sub}>Create an account to get started</Text>
          <Field label="Name" placeholder="Name" />
          <Field label="Email Address" placeholder="name@email.com" keyboardType="email-address" autoCapitalize="none" />
          <Field label="Password" placeholder="Create a password" secure />
          <Field placeholder="Confirm password" secure />
          <Pressable style={s.row} onPress={() => setAgree((a) => !a)}>
            <View style={[s.box, agree && { backgroundColor: c.primary, borderColor: c.primary }]}>
              {agree && <Ionicons name="checkmark" size={14} color="#fff" />}
            </View>
            <Text style={s.small}>
              I’ve read and agree with the <Text style={s.link}>Terms and Conditions</Text> and the <Text style={s.link}>Privacy Policy</Text>.
            </Text>
          </Pressable>
          <Btn title="Sign up" onPress={() => go('code')} style={{ marginTop: 24 }} />
          <Text style={[s.small, { textAlign: 'center', marginTop: 14 }]}>
            Already a member? <Text style={s.link} onPress={() => go('login')}>Login</Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const s = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '800', color: c.text },
  sub: { fontSize: 12, color: c.muted, marginTop: 4, marginBottom: 22 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 6 },
  box: { width: 18, height: 18, borderRadius: 4, borderWidth: 1.5, borderColor: c.border, alignItems: 'center', justifyContent: 'center' },
  small: { fontSize: 11, color: c.text, flex: 1 },
  link: { color: c.primary, fontWeight: '600' },
});
