import { useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Btn, Header, Screen, c } from '../components/ui';
import type { NavProps } from '../navigation';

const newCode = () => String(Math.floor(1000 + Math.random() * 9000));

export default function ConfirmCodeScreen({ go }: NavProps) {
  const [code, setCode] = useState('');
  const [sent, setSent] = useState(newCode);
  const [error, setError] = useState('');
  const ref = useRef<ComponentRef<typeof TextInput>>(null);

  const resend = () => {
    setSent(newCode());
    setCode('');
    setError('');

    // API: тестовый запрос на повторную отправку кода
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'resend code' }),
    }).catch(() => setError('Network error'));
  };

  const confirm = () => {
    if (code !== sent) return setError('Wrong code');
    go('settings');
  };

  return (
    <Screen>
      <Header onBack={() => go('signup')} />
      <View style={s.body}>
        <Text style={s.title}>Enter confirmation code</Text>
        <Text style={s.sub}>A 4-digit code was sent to{'\n'}lucasscott3@email.com</Text>
        <Text style={s.sub}>Demo code: {sent}</Text>

        <Pressable
          style={s.boxes}
          onPress={() => {
            ref.current?.blur();
            ref.current?.focus();
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={[s.box, i === code.length && { borderColor: c.primary, borderWidth: 2 }]}>
              <Text style={s.digit}>{code[i] ?? ''}</Text>
            </View>
          ))}
        </Pressable>
        <TextInput
          ref={ref}
          value={code}
          onChangeText={(t) => {
            setCode(t.replace(/[^0-9]/g, '').slice(0, 4));
            setError('');
          }}
          keyboardType="number-pad"
          maxLength={4}
          autoFocus
          style={{ position: 'absolute', opacity: 0, height: 1, width: 1 }}
        />
        {error ? <Text style={s.error}>{error}</Text> : null}
        <Text style={s.resend} onPress={resend}>Resend code</Text>
      </View>
      <View style={{ padding: 24 }}>
        <Btn title="Continue" onPress={confirm} />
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
  error: { color: 'red', fontSize: 12, marginTop: 14 },
  resend: { color: c.primary, fontWeight: '600', fontSize: 12, marginTop: 60 },
});