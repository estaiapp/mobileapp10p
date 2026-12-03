import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import type { NavProps } from '../navigation';
import { colors } from '../theme';

const ITEMS = [
  'Saved Messages',
  'Recent Calls',
  'Devices',
  'Notifications',
  'Appearance',
  'Language',
  'Privacy & Security',
  'Storage',
];

export default function SettingsScreen({ go }: NavProps) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Settings</Text>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={52} color="#9CC8FF" />
            <View style={styles.editBadge}>
              <Ionicons name="pencil" size={10} color="#fff" />
            </View>
          </View>
          <Text style={styles.name}>Lucas Scott</Text>
          <Text style={styles.username}>@lucasscott3</Text>
        </View>

        <View style={styles.list}>
          {ITEMS.map((item) => (
            <Pressable key={item} style={styles.row}>
              <Text style={styles.rowText}>{item}</Text>
              <Ionicons name="chevron-forward" size={16} color="#9AA0AC" />
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View style={styles.tabBar}>
        <Pressable style={styles.tab} onPress={() => go('chats')}>
          <Ionicons name="chatbubble" size={18} color="#C5C9D3" />
          <Text style={styles.tabText}>Chats</Text>
        </Pressable>
        <Pressable style={styles.tab}>
          <Ionicons name="person" size={18} color="#C5C9D3" />
          <Text style={styles.tabText}>Friends</Text>
        </Pressable>
        <Pressable style={styles.tab}>
          <Ionicons name="settings" size={18} color={colors.primary} />
          <Text style={[styles.tabText, styles.tabTextActive]}>Settings</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
    paddingVertical: 14,
  },
  scroll: { paddingHorizontal: 20, paddingBottom: 16 },
  profile: { alignItems: 'center', marginTop: 8, marginBottom: 24 },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 22,
    backgroundColor: '#DCEBFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editBadge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { fontSize: 14, fontWeight: '800', color: colors.text, marginTop: 14 },
  username: { fontSize: 10, color: colors.muted, marginTop: 4 },
  list: {},
  row: {
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowText: { fontSize: 12, color: colors.text },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 10,
    paddingBottom: 8,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: '#fff',
  },
  tab: { alignItems: 'center', gap: 4, minWidth: 60 },
  tabText: { fontSize: 9, color: '#9AA0AC' },
  tabTextActive: { color: colors.primary, fontWeight: '700' },
});