import React from 'react';
import { StyleSheet, Text as RNText, TextInput as RNTextInput, TextInputProps, TextProps } from 'react-native';

export const FONT = { regular: 'TitilliumWeb_400Regular', semi: 'TitilliumWeb_600SemiBold', bold: 'TitilliumWeb_700Bold' };

function fam(style: any) {
  const w = String(StyleSheet.flatten(style)?.fontWeight ?? '400');
  const family = w === 'bold' || Number(w) >= 700 ? FONT.bold : w === '600' ? FONT.semi : FONT.regular;
  return { fontFamily: family, fontWeight: 'normal' as const };
}

export const Text = (p: TextProps) => <RNText {...p} style={[p.style, fam(p.style)]} />;
export const TextInput = (p: TextInputProps) => <RNTextInput {...p} style={[p.style, fam(p.style)]} />;
