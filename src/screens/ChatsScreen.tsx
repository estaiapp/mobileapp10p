import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, Header, Screen, SearchBar, TabBar, c } from '../components/ui';
import { CHATS } from '../data';
import type { NavProps } from '../navigation';

type Chat = { id: string; name: string; text: string; unread?: number };

export default function ChatsScreen({ go }: NavProps) {
  const [chats, setChats] = useState<Chat[]>(CHATS);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(false);
  const [tab, setTab] = useState('chats');

  // API: загружаем список с тестового сервера
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((users: { id: number; name: string; company: { catchPhrase: string } }[]) =>
        setChats(users.map((u) => ({
          id: String(u.id),
          name: u.name,
          text: u.company.catchPhrase,
          unread: u.id <= 3 ? u.id : 0,
        })))
      )
      .catch(() => console.log('Ошибка загрузки'));
  }, []);

  const shown = chats.filter((i) => i.name.toLowerCase().includes(query.toLowerCase()));

  const open = (id: string) => {
    setChats((list) => list.map((i) => (i.id === id ? { ...i, unread: 0 } : i)));
    go('chat');
  };

  const remove = (id: string) => setChats((list) => list.filter((i) => i.id !== id));

  const addChat = () =>
    setChats((list) => [{ id: String(Date.now()), name: 'New chat', text: 'Say hi!' }, ...list]);

  return (
    <Screen>
      <Header
        title={tab === 'chats' ? 'Chats' : 'Friends'}
        left={
          <Pressable onPress={() => setEditing((e) => !e)} hitSlop={10}>
            <Text style={{ color: c.primary, fontWeight: '600', fontSize: 13 }}>
              {editing ? 'Done' : 'Edit'}
            </Text>
          </Pressable>
        }
        right={
          <Pressable onPress={addChat} hitSlop={10}>
            <Ionicons name="create-outline" size={22} color={c.primary} />
          </Pressable>
        }
      />
      <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
        <SearchBar placeholder="Search" value={query} onChangeText={setQuery} />
      </View>
      <FlatList
        data={shown}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <Pressable style={s.row} onPress={() => open(item.id)}>
            <Avatar />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={s.name}>{item.name}</Text>
              {tab === 'chats' && <Text style={s.text} numberOfLines={2}>{item.text}</Text>}
            </View>
            {editing ? (
              <Pressable onPress={() => remove(item.id)} hitSlop={10}>
                <Ionicons name="trash-outline" size={20} color="red" />
              </Pressable>
            ) : tab === 'chats' && item.unread ? (
              <View style={s.badge}>
                <Text style={s.badgeText}>{item.unread}</Text>
              </View>
            ) : null}
          </Pressable>
        )}
      />
      <TabBar
        active={tab}
        tabs={[
          { key: 'chats', label: 'Chats', icon: 'chatbubble' },
          { key: 'friends', label: 'Friends', icon: 'person' },
          { key: 'settings', label: 'Settings', icon: 'settings' },
        ]}
        onPress={(k) => (k === 'settings' ? go('settings') : setTab(k))}
      />
    </Screen>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10 },
  name: { fontSize: 13, fontWeight: '700', color: c.text },
  text: { fontSize: 11, color: c.muted, marginTop: 2 },
  badge: { minWidth: 20, height: 20, borderRadius: 10, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5 },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
});