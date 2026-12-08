import React, { useEffect, useRef, useState } from 'react';
import { useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, Header, Screen, c } from '../components/ui';
import type { NavProps } from '../navigation';

type Msg = { id: string; mine: boolean; text: string };

const INITIAL: Msg[] = [
  { id: '1', mine: false, text: 'Hey Lucas!' },
  { id: '2', mine: false, text: 'How’s your project going?' },
  { id: '3', mine: true, text: 'Hi Brooke!' },
  { id: '4', mine: true, text: 'It’s going well. Thanks for asking!' },
  { id: '5', mine: false, text: 'No worries. Let me know if you need any help 😉' },
];

export default function ChatScreen({ go }: NavProps) {
  const [msgs, setMsgs] = useState<Msg[]>(INITIAL);
  const [text, setText] = useState('');
  const list = useRef<FlatList<Msg>>(null);

  const send = (value: string = text) => {
    const t = value.trim();
    if (!t) return;
    setMsgs((m) => [...m, { id: String(Date.now()), mine: true, text: t }]);
    setText('');
    setTimeout(() => list.current?.scrollToEnd({ animated: true }), 50);

    // API: отправляем сообщение на тестовый сервер
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'message', body: t, userId: 1 }),
    })
      .then((res) => res.json())
      .then((data) => console.log('Отправлено:', data))
      .catch(() => console.log('Ошибка отправки'));
  };

  return (
    <Screen>
      <Header onBack={() => go('chats')} title="Brooke Davis" right={<Avatar size={32} />} />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <FlatList
          ref={list}
          data={msgs}
          keyExtractor={(m) => m.id}
          contentContainerStyle={{ padding: 16, gap: 10 }}
          renderItem={({ item }) => (
            <View style={[s.bubble, item.mine ? s.mine : s.theirs]}>
              <Text style={[s.who, item.mine && { color: '#CFE0FF' }]}>{item.mine ? 'Lucas' : 'Brooke'}</Text>
              <Text style={[s.msg, item.mine && { color: '#fff' }]}>{item.text}</Text>
            </View>
          )}
        />
        <View style={s.inputRow}>
          <Pressable onPress={() => send('👍')} hitSlop={10}>
            <Ionicons name="add" size={26} color={c.primary} />
          </Pressable>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Type a message..."
            placeholderTextColor={c.muted}
            onSubmitEditing={() => send()}
            style={s.input}
          />
          {text.trim().length > 0 && (
            <Pressable onPress={() => send()} style={s.send}>
              <Ionicons name="paper-plane" size={14} color="#fff" />
            </Pressable>
          )}
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const s = StyleSheet.create({
  bubble: { maxWidth: '75%', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8 },
  mine: { alignSelf: 'flex-end', backgroundColor: c.primary },
  theirs: { alignSelf: 'flex-start', backgroundColor: c.light },
  who: { fontSize: 9, fontWeight: '700', color: c.primary, marginBottom: 2 },
  msg: { fontSize: 13, color: c.text },
  inputRow: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 8 },
  input: { flex: 1, height: 40, borderRadius: 20, backgroundColor: c.light, paddingHorizontal: 14, fontSize: 13, color: c.text },
  send: { width: 30, height: 30, borderRadius: 15, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center' },
});