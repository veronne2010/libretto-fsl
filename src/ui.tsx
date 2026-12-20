import React, { ReactNode } from 'react';
import { Pressable, StyleSheet, TextInputProps, View, ViewStyle } from 'react-native';
import { Text, TextInput } from './Text';
import Svg, { Path } from 'react-native-svg';
import { C, R } from './theme';

export const Card = ({ children, style }: { children: ReactNode; style?: ViewStyle }) => (
  <View style={[s.card, style]}>{children}</View>
);

export const Btn = ({
  title, onPress, kind = 'primary', disabled, style,
}: { title: string; onPress: () => void; kind?: 'primary' | 'soft' | 'danger' | 'ghost'; disabled?: boolean; style?: ViewStyle }) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    style={({ pressed }) => [s.btn, s[`btn_${kind}`], (pressed || disabled) && { opacity: disabled ? 0.45 : 0.8 }, style]}
  >
    <Text style={[s.btnTxt, kind !== 'primary' && { color: kind === 'danger' ? C.danger : C.primary }]}>{title}</Text>
  </Pressable>
);

export const Field = ({ label, hint, ...p }: TextInputProps & { label: string; hint?: string }) => (
  <View style={{ marginBottom: 14 }}>
    <Text style={s.label}>{label}</Text>
    <TextInput placeholderTextColor="#98A2B3" {...p} style={[s.input, p.multiline && { minHeight: 70, textAlignVertical: 'top' }, p.style]} />
    {hint ? <Text style={s.hint}>{hint}</Text> : null}
  </View>
);

export function Segmented<T extends string>({
  value, options, onChange,
}: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <View style={s.seg}>
      {options.map((o) => (
        <Pressable key={o.value} onPress={() => onChange(o.value)} style={[s.segItem, value === o.value && s.segOn]}>
          <Text style={[s.segTxt, value === o.value && { color: '#fff' }]}>{o.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export const Chip = ({ text, onPress, on }: { text: string; onPress: () => void; on?: boolean }) => (
  <Pressable onPress={onPress} style={[s.chip, on && { backgroundColor: C.primary, borderColor: C.primary }]}>
    <Text style={[s.chipTxt, on && { color: '#fff' }]}>{text}</Text>
  </Pressable>
);

export const Label = ({ children }: { children: ReactNode }) => <Text style={s.label}>{children}</Text>;

const ICONS = {
  book: 'M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20',
  chart: 'M3 3v18h18 M8 17V9 M13 17V5 M18 17v-6',
  user: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h8 M8 17h8',
};
export const Icon = ({ name, color, size = 24 }: { name: keyof typeof ICONS; color: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <Path d={ICONS[name]} />
  </Svg>
);

export const s = StyleSheet.create({
  card: { backgroundColor: C.card, borderRadius: R, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: C.line },
  btn: { paddingVertical: 13, paddingHorizontal: 18, borderRadius: 12, alignItems: 'center' },
  btn_primary: { backgroundColor: C.primary },
  btn_soft: { backgroundColor: C.primarySoft },
  btn_danger: { backgroundColor: '#FEE4E2' },
  btn_ghost: { backgroundColor: 'transparent' },
  btnTxt: { color: '#fff', fontWeight: '700', fontSize: 15 },
  label: { fontSize: 12, fontWeight: '700', color: C.muted, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 },
  hint: { fontSize: 12, color: C.muted, marginTop: 4 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#D0D5DD', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 11, fontSize: 16, color: C.text },
  seg: { flexDirection: 'row', backgroundColor: '#E9EDF5', borderRadius: 12, padding: 3, marginBottom: 14 },
  segItem: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  segOn: { backgroundColor: C.primary },
  segTxt: { fontWeight: '700', color: C.text, fontSize: 14 },
  chip: { paddingVertical: 7, paddingHorizontal: 12, borderRadius: 99, borderWidth: 1, borderColor: '#C7D2EA', backgroundColor: '#fff', marginRight: 8, marginBottom: 8 },
  chipTxt: { color: C.text, fontSize: 13, fontWeight: '600' },
});
