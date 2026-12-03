
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, Header, Screen, SearchBar, TabBar, c } from '../components/ui';
import { CHATS } from '../data';
import type { NavProps } from '../navigation';

export default function ChatsScreen({ go }: NavProps) {
  return (
    <Screen>
      <Header
        title="Chats"
        left={<Text style={{ color: c.primary, fontWeight: '600', fontSize: 13 }}>Edit</Text>}
        right={<Ionicons name="create-outline" size={22} color={c.primary} />}
      />
      <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
        <SearchBar placeholder="Search" />
      </View>
      <FlatList
        data={CHATS}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <Pressable style={s.row} onPress={() => go('chat')}>
            <Avatar />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={s.name}>{item.name}</Text>
              <Text style={s.text} numberOfLines={2}>{item.text}</Text>
            </View>
            {item.unread ? (
              <View style={s.badge}>
                <Text style={s.badgeText}>{item.unread}</Text>
              </View>
            ) : null}
          </Pressable>
        )}
      />
      <TabBar
        active="chats"
        tabs={[
          { key: 'chats', label: 'Chats', icon: 'chatbubble' },
          { key: 'friends', label: 'Friends', icon: 'person' },
          { key: 'settings', label: 'Settings', icon: 'settings' },
        ]}
        onPress={(k) => k === 'settings' && go('settings')}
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
