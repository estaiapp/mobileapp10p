import { useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Btn, Header, Screen, c } from '../components/ui';
import type { NavProps } from '../navigation';

export default function ConfirmCodeScreen({ go }: NavProps) {
  const [code, setCode] = useState('');
  const ref = useRef<ComponentRef<typeof TextInput>>(null);

  return (
    <Screen>
      <Header onBack={() => go('signup')} />
      <View style={s.body}>
        <Text style={s.title}>Enter confirmation code</Text>
        <Text style={s.sub}>A 4-digit code was sent to{' \n'}lucasscott3@email.com</Text>

        <Pressable style={s.boxes} onPress={() => ref.current?.focus()}>
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={[s.box, i === code.length && { borderColor: c.primary, borderWidth: 2 }]}>
              <Text style={s.digit}>{code[i] ?? ''}</Text>
            </View>
          ))}
        </Pressable>
        <TextInput
          ref={ref}
          value={code}
          onChangeText={(t) => setCode(t.replace(/[^0-9]/g, '').slice(0, 4))}
          keyboardType="number-pad"
          maxLength={4}
          autoFocus
          style={{ position: 'absolute', opacity: 0, height: 1, width: 1 }}
        />
        <Text style={s.resend}>Resend code</Text>
      </View>
      <View style={{ padding: 24 }}>
        <Btn title="Continue" onPress={() => go('settings')} />
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  body: { flex: 1, alignItems: 'center', paddingTop: 60 },
  title: { fontSize: 18, fontWeight: '800', color: c.text },
  sub: { fontSize: 12, color: c.muted, textAlign: 'center', marginTop: 8 },
  boxes: { flexDirection: 'row', gap: 12, marginTop: 32 },
  box: { width: 44, height: 44, borderRadius: 8, borderWidth: 1, borderColor: c.border, alignItems: 'center', justifyContent: 'center' },
  digit: { fontSize: 18, fontWeight: '700', color: c.text },
  resend: { color: c.primary, fontWeight: '600', fontSize: 12, marginTop: 120 },
});