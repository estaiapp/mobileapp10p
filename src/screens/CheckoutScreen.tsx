
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Btn, Field, Header, Screen, c } from '../components/ui';
import type { NavProps } from '../navigation';

export default function CheckoutScreen({ go }: NavProps) {
  const [payment, setPayment] = useState('Credit Card');

  return (
    <Screen>
      <Header title="Checkout" onBack={() => go('bag')} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={s.heading}>Shipping Address</Text>
        <Field label="Full Name" placeholder="Full Name" />
        <Field label="Address" placeholder="Street address" />
        <Field label="City" placeholder="City" />
        <Field label="Postal Code" placeholder="Postal Code" keyboardType="number-pad" />
        <Text style={s.heading}>Payment Method</Text>
        {['Credit Card', 'PayPal', 'Cash on Delivery'].map((p) => (
          <Text
            key={p}
            onPress={() => setPayment(p)}
            style={[s.option, payment === p && s.selected]}
          >
            {payment === p ? '●  ' : '○  '}{p}
          </Text>
        ))}
        <Text style={s.heading}>Order Summary</Text>
        <View style={s.summary}>
          <Text style={s.muted}>Subtotal</Text>
          <Text style={s.value}>€ 83.00</Text>
        </View>
        <View style={s.summary}>
          <Text style={s.muted}>Shipping</Text>
          <Text style={s.value}>€ 5.00</Text>
        </View>
        <View style={[s.summary, { marginTop: 10 }]}>
          <Text style={s.heading}>Total</Text>
          <Text style={s.value}>€ 88.00</Text>
        </View>
        <Btn title="Place Order" onPress={() => go('empty')} style={{ marginTop: 24 }} />
      </ScrollView>
    </Screen>
  );
}

const s = StyleSheet.create({
  heading: { fontSize: 14, fontWeight: '800', color: c.text, marginTop: 18, marginBottom: 12 },
  option: { fontSize: 12, color: c.muted, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.border },
  selected: { color: c.primary, fontWeight: '700' },
  summary: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 },
  muted: { fontSize: 12, color: c.muted },
  value: { fontSize: 12, color: c.text, fontWeight: '700' },
});
