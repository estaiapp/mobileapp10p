import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Field, Screen, c } from '../components/ui';
import type { NavProps } from '../navigation';

export default function SignUpScreen({ go }: NavProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);

  const signUp = () => {
    if (loading) return;
    if (!name.trim()) return setError('Enter your name');
    if (!email.includes('@')) return setError('Enter a valid email');
    if (password.length < 6) return setError('Password: at least 6 characters');
    if (password !== confirm) return setError('Passwords do not match');
    if (!agree) return setError('Accept the terms first');
    setError('');
    setLoading(true);

    // API: тестовая регистрация (пароль на чужой сервер не отправляем)
    fetch('https://jsonplaceholder.typicode.com/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name.trim(), email: email.trim() }),
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        go('code');
      })
      .catch(() => {
        setError('Network error, try again');
        setLoading(false);
      });
  };

  return (
    <Screen>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ padding: 24 }} keyboardShouldPersistTaps="handled">
          <Text style={s.title}>Sign up</Text>
          <Text style={s.sub}>Create an account to get started</Text>
          <Field label="Name" placeholder="Name" value={name} onChangeText={setName} />
          <Field label="Email Address" placeholder="name@email.com" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
          <Field label="Password" placeholder="Create a password" secure value={password} onChangeText={setPassword} />
          <Field placeholder="Confirm password" secure value={confirm} onChangeText={setConfirm} />
          <Pressable style={s.row} onPress={() => setAgree((a) => !a)}>
            <View style={[s.box, agree && { backgroundColor: c.primary, borderColor: c.primary }]}>
              {agree && <Ionicons name="checkmark" size={14} color="#fff" />}
            </View>
            <Text style={s.small}>
              I’ve read and agree with the{' '}
              <Text style={s.link} onPress={() => setInfo('Terms: this is a study project.')}>Terms and Conditions</Text> and the{' '}
              <Text style={s.link} onPress={() => setInfo('Privacy: your password is not sent anywhere.')}>Privacy Policy</Text>.
            </Text>
          </Pressable>
          {info ? <Text style={s.info}>{info}</Text> : null}
          {error ? <Text style={s.error}>{error}</Text> : null}
          <Btn title={loading ? 'Loading...' : 'Sign up'} onPress={signUp} style={{ marginTop: 24 }} />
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
  info: { color: c.muted, fontSize: 11, marginTop: 8 },
  error: { color: 'red', fontSize: 12, marginTop: 10 },
});