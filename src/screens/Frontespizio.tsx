import React from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { Text } from '../Text';
import { Btn, Card, Chip, Field, Label, Segmented } from '../ui';
import { C } from '../theme';
import { AppData, Classe, Profile, SchoolYear } from '../types';
import { CLASSI, newYear } from '../store';

interface Props {
  data: AppData;
  year: SchoolYear;
  update: (fn: (d: AppData) => AppData) => void;
}

export function Frontespizio({ data, year, update }: Props) {
  const setProfile = (p: Partial<Profile>) => update((d) => ({ ...d, profile: { ...d.profile, ...p } }));
  const setYear = (p: Partial<SchoolYear>) =>
    update((d) => ({ ...d, years: d.years.map((y) => (y.id === year.id ? { ...y, ...p } : y)) }));

  const addYear = () =>
    update((d) => {
      const last = [...d.years].sort((a, b) => a.annoDa.localeCompare(b.annoDa)).pop();
      const y = newYear(last);
      return { ...d, years: [...d.years, y], currentYearId: y.id };
    });

  const removeYear = () => {
    if (data.years.length < 2) return Alert.alert('Non eliminabile', 'Deve esistere almeno un anno scolastico.');
    Alert.alert('Eliminare questo anno?', `Verranno cancellate anche le ${year.entries.length} registrazioni di ${year.annoDa}/${year.annoA}.`, [
      { text: 'Annulla', style: 'cancel' },
      {
        text: 'Elimina', style: 'destructive',
        onPress: () => update((d) => { const years = d.years.filter((y) => y.id !== year.id); return { ...d, years, currentYearId: years[0].id }; }),
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <Text style={{ fontWeight: '800', fontSize: 16, color: C.text, marginBottom: 10 }}>Studente</Text>
      <Field label="Studente" value={data.profile.studente} onChangeText={(v) => setProfile({ studente: v })} placeholder="Cognome Nome" autoCapitalize="words" />
      <Field label="E-mail" value={data.profile.email} onChangeText={(v) => setProfile({ email: v })} keyboardType="email-address" autoCapitalize="none" />
      <Field label="Telefono" value={data.profile.telefono} onChangeText={(v) => setProfile({ telefono: v })} keyboardType="phone-pad" />

      <Text style={{ fontWeight: '800', fontSize: 16, color: C.text, marginVertical: 10 }}>Anni scolastici (libretti)</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {[...data.years].sort((a, b) => a.annoDa.localeCompare(b.annoDa)).map((y) => (
          <Chip key={y.id} text={`${y.annoDa}/${y.annoA} · ${y.classe}`} on={y.id === year.id} onPress={() => update((d) => ({ ...d, currentYearId: y.id }))} />
        ))}
        <Chip text="+ Nuovo anno" onPress={addYear} />
      </View>

      <Card style={{ marginTop: 6 }}>
        <Field label="Istituto" value={year.istituto} onChangeText={(v) => setYear({ istituto: v })} autoCapitalize="words" />
        <Label>Classe</Label>
        <Segmented<Classe> value={year.classe} onChange={(v) => setYear({ classe: v })} options={CLASSI.map((c) => ({ value: c, label: c }))} />
        <Field label="Sezione" value={year.sezione} onChangeText={(v) => setYear({ sezione: v.toUpperCase() })} autoCapitalize="characters" />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <View style={{ flex: 1 }}><Field label="Anno scolastico" value={year.annoDa} onChangeText={(v) => setYear({ annoDa: v.replace(/\D/g, '').slice(0, 4) })} keyboardType="number-pad" /></View>
          <Text style={{ alignSelf: 'center', fontSize: 22, color: C.muted, marginTop: 6 }}>/</Text>
          <View style={{ flex: 1 }}><Field label=" " value={year.annoA} onChangeText={(v) => setYear({ annoA: v.replace(/\D/g, '').slice(0, 4) })} keyboardType="number-pad" /></View>
        </View>
        <Field label="Docente tutor" value={year.docenteTutor} onChangeText={(v) => setYear({ docenteTutor: v })} autoCapitalize="words" />
        <Btn title="Elimina questo anno scolastico" kind="danger" onPress={removeYear} />
      </Card>
      <Text style={{ color: C.muted, fontSize: 12 }}>I dati restano solo su questo dispositivo.</Text>
    </ScrollView>
  );
}
