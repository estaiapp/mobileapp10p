import { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Btn } from '../components/ui';
import type { NavProps } from '../navigation';
import { colors } from '../theme';

const ITEMS: Record<string, string[]> = {
  'Saved Messages': ['Project notes', 'Shopping list'],
  'Recent Calls': ['Brooke Davis', 'Mom'],
  'Devices': ['This phone', 'Laptop'],
  'Notifications': ['On', 'Off'],
  'Appearance': ['Light', 'Dark'],
  'Language': ['English', 'Русский', 'Қазақша'],
  'Privacy & Security': ['Everyone', 'Contacts only'],
  'Storage': ['Keep media', 'Clear cache'],
};

export default function SettingsScreen({ go }: NavProps) {
  const [open, setOpen] = useState('');
  const [chosen, setChosen] = useState<Record<string, string>>({});
  const [name, setName] = useState('Lucas Scott');
  const [editing, setEditing] = useState(false);
  const [tab, setTab] = useState<'settings' | 'friends'>('settings');
  const [friends, setFriends] = useState<{ id: number; name: string }[]>([]);
  const [logout, setLogout] = useState(false);

  // API: загружаем друзей с тестового сервера
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then(setFriends)
      .catch(() => console.log('Ошибка загрузки'));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>{tab === 'settings' ? 'Settings' : 'Friends'}</Text>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {tab === 'friends' ? (
          friends.map((f) => (
            <Pressable key={f.id} style={styles.row} onPress={() => go('chat')}>
              <Text style={styles.rowText}>{f.name}</Text>
              <Ionicons name="chatbubble-outline" size={16} color={colors.primary} />
            </Pressable>
          ))
        ) : (
          <>
            <View style={styles.profile}>
              <Pressable style={styles.avatar} onPress={() => setEditing((e) => !e)}>
                <Ionicons name="person" size={52} color="#9CC8FF" />
                <View style={styles.editBadge}>
                  <Ionicons name={editing ? 'checkmark' : 'pencil'} size={10} color="#fff" />
                </View>
              </Pressable>
              {editing ? (
                <TextInput value={name} onChangeText={setName} autoFocus onSubmitEditing={() => setEditing(false)} style={styles.name} />
              ) : (
                <Text style={styles.name}>{name}</Text>
              )}
              <Text style={styles.username}>@lucasscott3</Text>
            </View>

            {Object.keys(ITEMS).map((item) => (
              <View key={item}>
                <Pressable style={styles.row} onPress={() => setOpen(open === item ? '' : item)}>
                  <Text style={styles.rowText}>{item}</Text>
                  <Ionicons name={open === item ? 'chevron-down' : 'chevron-forward'} size={16} color="#9AA0AC" />
                </Pressable>
                {open === item &&
                  ITEMS[item].map((option) => (
                    <Pressable key={option} style={[styles.row, styles.option]} onPress={() => setChosen({ ...chosen, [item]: option })}>
                      <Text style={styles.rowText}>{option}</Text>
                      {chosen[item] === option && <Ionicons name="checkmark" size={16} color={colors.primary} />}
                    </Pressable>
                  ))}
              </View>
            ))}

            <Pressable style={styles.row} onPress={() => setLogout(true)}>
              <Text style={[styles.rowText, { color: 'red' }]}>Log out</Text>
            </Pressable>
          </>
        )}
      </ScrollView>

      <View style={styles.tabBar}>
        <Pressable style={styles.tab} onPress={() => go('chats')}>
          <Ionicons name="chatbubble" size={18} color="#C5C9D3" />
          <Text style={styles.tabText}>Chats</Text>
        </Pressable>
        <Pressable style={styles.tab} onPress={() => setTab('friends')}>
          <Ionicons name="person" size={18} color={tab === 'friends' ? colors.primary : '#C5C9D3'} />
          <Text style={[styles.tabText, tab === 'friends' && styles.tabTextActive]}>Friends</Text>
        </Pressable>
        <Pressable style={styles.tab} onPress={() => setTab('settings')}>
          <Ionicons name="settings" size={18} color={tab === 'settings' ? colors.primary : '#C5C9D3'} />
          <Text style={[styles.tabText, tab === 'settings' && styles.tabTextActive]}>Settings</Text>
        </Pressable>
      </View>

      <Modal visible={logout} transparent animationType="fade" onRequestClose={() => setLogout(false)}>
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Log out</Text>
            <Text style={styles.dialogText}>
              Are you sure you want to log out? You’ll need to login again to use the app.
            </Text>
            <View style={styles.buttons}>
              <Btn title="Cancel" outline onPress={() => setLogout(false)} style={styles.button} />
              <Btn title="Log out" onPress={() => go('login')} style={styles.button} />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { textAlign: 'center', fontSize: 13, fontWeight: '700', color: colors.text, paddingVertical: 14 },
  scroll: { paddingHorizontal: 20, paddingBottom: 16 },
  profile: { alignItems: 'center', marginTop: 8, marginBottom: 24 },
  avatar: { width: 84, height: 84, borderRadius: 22, backgroundColor: '#DCEBFF', alignItems: 'center', justifyContent: 'center' },
  editBadge: { position: 'absolute', right: -4, bottom: -4, width: 20, height: 20, borderRadius: 10, backgroundColor: colors.primary, borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 14, fontWeight: '800', color: colors.text, marginTop: 14 },
  username: { fontSize: 10, color: colors.muted, marginTop: 4 },
  row: { height: 46, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: colors.border },
  option: { paddingLeft: 16 },
  rowText: { fontSize: 12, color: colors.text },
  tabBar: { flexDirection: 'row', justifyContent: 'space-around', paddingTop: 10, paddingBottom: 8, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: '#fff' },
  tab: { alignItems: 'center', gap: 4, minWidth: 60 },
  tabText: { fontSize: 9, color: '#9AA0AC' },
  tabTextActive: { color: colors.primary, fontWeight: '700' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 32 },
  dialog: { backgroundColor: '#fff', borderRadius: 16, padding: 20 },
  dialogTitle: { textAlign: 'center', fontSize: 15, fontWeight: '800', color: colors.text },
  dialogText: { textAlign: 'center', fontSize: 12, color: colors.muted, marginTop: 8 },
  buttons: { flexDirection: 'row', gap: 10, marginTop: 18 },
  button: { flex: 1, height: 40 },
});