import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Field, Header, Screen, c } from '../components/ui';
import { bag } from './BagScreen';
import { shop } from './ShopHomeScreen';
import type { NavProps } from '../navigation';

const STEPS = ['Your bag', 'Shipping', 'Payment', 'Review'];

export default function CheckoutScreen({ go }: NavProps) {
  const [step, setStep] = useState(2); // 1 Shipping, 2 Payment, 3 Review
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postal, setPostal] = useState('');
  const [method, setMethod] = useState('Credit Card');
  const [cards, setCards] = useState(['Mastercard 1234', 'Visa 9876']);
  const [card, setCard] = useState('Mastercard 1234');
  const [same, setSame] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const subtotal = bag.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const total = subtotal + 5;

  const open = (n: number) => {
    setError('');
    if (n === 0) return go('bag');
    setStep(n);
  };

  const next = () => {
    if (loading) return;
    if (step === 1) {
      if (!name || !address || !city || !postal) return setError('Fill in all fields');
      return open(2);
    }
    if (step === 2) return open(3);
    if (!name || !address || !city || !postal) {
      setStep(1);
      return setError('Fill in the shipping address');
    }

    // API: отправляем заказ на тестовый сервер
    setLoading(true);
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ total }),
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        bag.items = [];
        shop.count = 0;
        go('empty');
      })
      .catch(() => {
        setError('Network error');
        setLoading(false);
      });
  };

  const radio = (value: string) => (
    <Pressable style={s.line} onPress={() => setMethod(value)}>
      <Ionicons name={method === value ? 'radio-button-on' : 'radio-button-off'} size={18} color={c.primary} />
      <Text style={s.bold}>{value}</Text>
    </Pressable>
  );

  return (
    <Screen>
      <Header
        title="Checkout"
        left={<Text style={s.link} onPress={() => go('bag')}>Cancel</Text>}
      />
      <View style={s.steps}>
        {STEPS.map((label, i) => (
          <Pressable key={label} style={s.step} onPress={() => i < step && open(i)}>
            <View style={[s.circle, i === step && { backgroundColor: c.primary }]}>
              {i < step ? (
                <Ionicons name="checkmark" size={12} color={c.primary} />
              ) : (
                <Text style={[s.num, i === step && { color: '#fff' }]}>{i + 1}</Text>
              )}
            </View>
            <Text style={s.small}>{label}</Text>
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
        {step === 1 && (
          <>
            <Text style={s.heading}>Shipping address</Text>
            <Field label="Full Name" placeholder="Full Name" value={name} onChangeText={setName} />
            <Field label="Address" placeholder="Street address" value={address} onChangeText={setAddress} />
            <Field label="City" placeholder="City" value={city} onChangeText={setCity} />
            <Field label="Postal Code" placeholder="Postal Code" keyboardType="number-pad" value={postal} onChangeText={setPostal} />
          </>
        )}

        {step === 2 && (
          <>
            <Text style={s.heading}>Choose a payment method</Text>
            <Text style={s.muted}>You won’t be charged until you review the order on the next page</Text>
            <View style={s.panel}>
              {radio('Credit Card')}
              {method === 'Credit Card' && (
                <>
                  {cards.map((item) => (
                    <Pressable key={item} style={[s.card, card === item && { backgroundColor: c.soft }]} onPress={() => setCard(item)}>
                      <Text style={s.value}>{item.split(' ')[0]}{'\n'}xxxx xxxx xxxx {item.split(' ')[1]}</Text>
                      {card === item && <Ionicons name="checkmark" size={16} color={c.primary} />}
                    </Pressable>
                  ))}
                  <Text style={[s.link, s.add]} onPress={() => cards.length < 3 && setCards([...cards, 'Demo 0000'])}>
                    + Add new card
                  </Text>
                  <Pressable style={s.line} onPress={() => setSame(!same)}>
                    <Ionicons name={same ? 'checkbox' : 'square-outline'} size={18} color={c.primary} />
                    <Text style={[s.muted, { flex: 1, marginLeft: 8 }]}>My billing address is the same as my shipping address</Text>
                  </Pressable>
                </>
              )}
            </View>
            <View style={s.panel}>{radio('Apple Pay')}</View>
          </>
        )}

        {step === 3 && (
          <>
            <Text style={s.heading}>Review your order</Text>
            <Text style={s.muted}>{method === 'Credit Card' ? card : method}</Text>
            <Text style={s.muted}>{address ? `${name}, ${address}, ${city}` : 'No shipping address yet'}</Text>
            {[['Subtotal', subtotal], ['Shipping', 5], ['Total', total]].map(([label, sum]) => (
              <View key={label} style={s.summary}>
                <Text style={s.muted}>{label}</Text>
                <Text style={s.bold}>€ {Number(sum).toFixed(2)}</Text>
              </View>
            ))}
          </>
        )}
        {error ? <Text style={s.error}>{error}</Text> : null}
      </ScrollView>

      <View style={{ padding: 16 }}>
        <Btn title={loading ? 'Loading...' : step === 3 ? 'Place order' : 'Continue'} onPress={next} />
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  steps: { flexDirection: 'row', paddingVertical: 10 },
  step: { flex: 1, alignItems: 'center', gap: 6 },
  circle: { width: 20, height: 20, borderRadius: 10, backgroundColor: c.soft, alignItems: 'center', justifyContent: 'center' },
  num: { fontSize: 10, color: c.muted },
  small: { fontSize: 10, color: c.text },
  heading: { fontSize: 14, fontWeight: '800', color: c.text, marginBottom: 8 },
  muted: { fontSize: 11, color: c.muted, marginTop: 4 },
  panel: { borderWidth: 1, borderColor: c.border, borderRadius: 12, padding: 12, marginTop: 12 },
  line: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
  bold: { fontSize: 12, fontWeight: '700', color: c.text, marginLeft: 8 },
  card: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: c.border, borderRadius: 10, padding: 12, marginTop: 8 },
  value: { fontSize: 11, lineHeight: 17, color: c.text },
  link: { color: c.primary, fontSize: 12, fontWeight: '700' },
  add: { textAlign: 'center', marginVertical: 14 },
  summary: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  error: { color: 'red', fontSize: 12, marginTop: 10 },
});