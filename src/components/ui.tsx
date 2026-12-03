
import { ReactNode, useState } from 'react';
import type { ComponentProps } from 'react';
import { Pressable, StyleProp, StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export type IconName = ComponentProps<typeof Ionicons>['name'];

// true = сверху показывается панель перехода между экранами
export const DEV_BAR = true;

export const c = {
  primary: '#0066FF',
  soft: '#E8F0FE',
  bg: '#FFFFFF',
  light: '#F6F8FC',
  text: '#0F1222',
  muted: '#8A8F9C',
  border: '#E1E4EA',
};

export function Screen({ children, style }: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const edges = DEV_BAR
    ? (['bottom', 'left', 'right'] as const)
    : (['top', 'bottom', 'left', 'right'] as const);

  return (
    <SafeAreaView
      edges={edges}
      style={[{ flex: 1, backgroundColor: c.bg }, style]}
    >
      {children}
    </SafeAreaView>
  );
}

export function Btn({ title, onPress, outline, style }: {
  title: string;
  onPress?: () => void;
  outline?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        s.btn,
        outline && s.btnOutline,
        pressed && { opacity: 0.8 },
        style
      ]}
    >
      <Text style={[s.btnText, outline && { color: c.primary }]}>
        {title}
      </Text>
    </Pressable>
  );
}

export function Header({ title, onBack, left, right }: {
  title?: string;
  onBack?: () => void;
  left?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <View style={s.header}>
      <View style={s.hSide}>
        {onBack ? (
          <Pressable onPress={onBack} hitSlop={10}>
            <Ionicons name="chevron-back" size={26} color={c.primary} />
          </Pressable>
        ) : (
          left
        )}
      </View>
      <Text style={s.hTitle}>{title}</Text>
      <View style={[s.hSide, { alignItems: 'flex-end' }]}>
        {right}
      </View>
    </View>
  );
}

export function Field({ label, secure, ...rest }: TextInputProps & {
  label?: string;
  secure?: boolean;
}) {
  const [hidden, setHidden] = useState(!!secure);
  const [focused, setFocused] = useState(false);

  return (
    <View style={{ marginBottom: 14 }}>
      {label ? <Text style={s.label}>{label}</Text> : null}
      <View style={[s.inputWrap, focused && { borderColor: c.primary }]}>
        <TextInput
          {...rest}
          secureTextEntry={hidden}
          placeholderTextColor={c.muted}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={s.input}
        />
        {secure ? (
          <Pressable onPress={() => setHidden((h) => !h)}>
            <Ionicons
              name={hidden ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={c.muted}
            />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

export function SearchBar(props: TextInputProps) {
  return (
    <View style={s.search}>
      <Ionicons name="search" size={18} color={c.text} />
      <TextInput
        {...props}
        placeholderTextColor={c.muted}
        style={{
          flex: 1,
          marginLeft: 8,
          fontSize: 14,
          color: c.text
        }}
      />
    </View>
  );
}

export function Chip({ label, active, onPress }: {
  label: string;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[s.chip, active && { backgroundColor: c.primary }]}
    >
      <Text style={[s.chipText, active && { color: '#fff' }]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function Placeholder({ style }: {
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[
        {
          backgroundColor: c.soft,
          alignItems: 'center',
          justifyContent: 'center'
        },
        style
      ]}
    >
      <Ionicons name="image-outline" size={28} color="#B7CCF5" />
    </View>
  );
}

export function Avatar({ size = 44 }: { size?: number }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: c.soft,
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Ionicons name="person" size={size * 0.5} color="#7FA8F5" />
    </View>
  );
}

export function TabBar({ tabs, active, onPress }: {
  tabs: {
    key: string;
    label: string;
    icon: IconName;
  }[];
  active: string;
  onPress: (key: string) => void;
}) {
  return (
    <View style={s.tabbar}>
      {tabs.map((t) => (
        <Pressable
          key={t.key}
          onPress={() => onPress(t.key)}
          style={{ alignItems: 'center', flex: 1 }}
        >
          <Ionicons
            name={t.icon}
            size={22}
            color={t.key === active ? c.primary : '#C3CAD6'}
          />
          <Text
            style={{
              fontSize: 10,
              marginTop: 2,
              fontWeight: '600',
              color: t.key === active ? c.text : c.muted
            }}
          >
            {t.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const PINS: [number, number][] = [
  [18, 12], [32, 22], [55, 18], [75, 28],
  [10, 40], [45, 43], [68, 50], [84, 43],
  [24, 58], [58, 66], [40, 76], [78, 74]
];

export function MapCanvas({ style, selected, onPin }: {
  style?: StyleProp<ViewStyle>;
  selected?: number;
  onPin?: (i: number) => void;
}) {
  return (
    <View
      style={[
        { backgroundColor: '#E9ECF1', overflow: 'hidden' },
        style
      ]}
    >
      {[10, 30, 50, 70, 90].map((p) => (
        <View
          key={'h' + p}
          style={{
            position: 'absolute',
            left: -20,
            right: -20,
            top: `${p}%` as `${number}%`,
            height: 7,
            backgroundColor: '#fff',
            transform: [{ rotate: '-8deg' }]
          }}
        />
      ))}

      {[15, 40, 65, 88].map((p) => (
        <View
          key={'v' + p}
          style={{
            position: 'absolute',
            top: -20,
            bottom: -20,
            left: `${p}%` as `${number}%`,
            width: 7,
            backgroundColor: '#fff',
            transform: [{ rotate: '10deg' }]
          }}
        />
      ))}

      {PINS.map(([x, y], i) => {
        const dim = selected !== undefined && i !== selected;

        return (
          <Pressable
            key={i}
            onPress={() => onPin?.(i)}
            style={{
              position: 'absolute',
              left: `${x}%` as `${number}%`,
              top: `${y}%` as `${number}%`
            }}
          >
            <Ionicons
              name="location-sharp"
              size={i === selected ? 42 : 28}
              color={dim ? '#B5BAC4' : c.primary}
            />
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  btn: {
    backgroundColor: c.primary,
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  btnOutline: {
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: c.primary
  },
  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 48
  },
  hSide: { width: 70 },
  hTitle: {
    flex: 1,
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 15,
    color: c.text
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: c.text,
    marginBottom: 6
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: c.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 46,
    backgroundColor: '#fff'
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: c.text
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: c.light,
    borderRadius: 20,
    paddingHorizontal: 14,
    height: 40
  },
  chip: {
    backgroundColor: c.soft,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8
  },
  chipText: {
    color: c.primary,
    fontSize: 11,
    fontWeight: '700'
  },
  tabbar: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#F0F2F6',
    backgroundColor: '#fff'
  },
});
