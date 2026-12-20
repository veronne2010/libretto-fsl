import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, View } from 'react-native';
import { Text } from '../Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Btn, Chip, Field, Label, Segmented, s } from '../ui';
import { C } from '../theme';
import { Entry, Tipologia } from '../types';
import { dateToISO, fmtDate, fmtHours, isoToDate, parseHours, todayISO, uid } from '../store';

const QUICK = ['1', '2', '3', '4', '5', '6', '8'];

export function EntryForm({
  entry, enti, onSave, onDelete, onClose,
}: { entry: Entry | null; enti: string[]; onSave: (e: Entry) => void; onDelete: (id: string) => void; onClose: () => void }) {
  const [data, setData] = useState(entry?.data ?? todayISO());
  const [tip, setTip] = useState<Tipologia>(entry?.tipologia ?? 'FSL');
  const [ente, setEnte] = useState(entry?.ente ?? '');
  const [mot, setMot] = useState(entry?.motivazione ?? '');
  const [eff, setEff] = useState(entry ? fmtHours(entry.oreEffettuate) : '');
  const [reg, setReg] = useState(entry ? fmtHours(entry.oreRegistrate) : '');
  const [regTouched, setRegTouched] = useState(!!entry);

  const setEffective = (v: string) => {
    setEff(v);
    if (!regTouched) setReg(v);
  };

  const pickDate = () => {
    if (Platform.OS === 'android')
      DateTimePickerAndroid.open({ value: isoToDate(data), mode: 'date', onChange: (_e, d) => d && setData(dateToISO(d)) });
  };

  const save = () => {
    const oe = parseHours(eff);
    const or = reg.trim() === '' ? oe : parseHours(reg);
    if (oe === null || oe <= 0 || or === null) return Alert.alert('Ore non valide', 'Inserisci le ore effettuate (es. 4 oppure 2,5).');
    if (tip === 'FSL' && !ente.trim()) return Alert.alert('Ente mancante', 'Per le ore FSL indica il laboratorio / ente ospitante.');
    onSave({
      id: entry?.id ?? uid(), data, tipologia: tip, ente: tip === 'FSL' ? ente.trim() : '',
      motivazione: mot.trim(), oreEffettuate: oe, oreRegistrate: or,
    });
  };

  const remove = () =>
    Alert.alert('Eliminare la registrazione?', 'L\'operazione non si può annullare.', [
      { text: 'Annulla', style: 'cancel' },
      { text: 'Elimina', style: 'destructive', onPress: () => entry && onDelete(entry.id) },
    ]);

  return (
    <Modal animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 }}>
            <Text style={{ fontSize: 20, fontWeight: '800', color: C.text }}>{entry ? 'Modifica registrazione' : 'Nuova registrazione'}</Text>
            <Pressable onPress={onClose}><Text style={{ color: C.primary, fontWeight: '700', fontSize: 16 }}>Chiudi</Text></Pressable>
          </View>
          <ScrollView contentContainerStyle={{ padding: 16, paddingTop: 0 }} keyboardShouldPersistTaps="handled">
            <Label>Tipologia</Label>
            <Segmented value={tip} onChange={setTip} options={[{ value: 'FSL', label: 'FSL' }, { value: 'Orientamento', label: 'Orientamento' }]} />

            <Label>Data</Label>
            <View style={{ marginBottom: 14, alignItems: 'flex-start' }}>
              {Platform.OS === 'ios' ? (
                <DateTimePicker value={isoToDate(data)} mode="date" display="compact" locale="it-IT" onChange={(_e, d) => d && setData(dateToISO(d))} />
              ) : (
                <Btn title={fmtDate(data)} kind="soft" onPress={pickDate} />
              )}
            </View>

            {tip === 'FSL' && (
              <>
                <Field label="Laboratorio / Ente ospitante" value={ente} onChangeText={setEnte} placeholder="es. Azienda Rossi S.r.l." />
                {enti.length > 0 && (
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: -6, marginBottom: 8 }}>
                    {enti.map((e) => <Chip key={e} text={e} on={e.toLowerCase() === ente.trim().toLowerCase()} onPress={() => setEnte(e)} />)}
                  </View>
                )}
              </>
            )}
            <Field label="Motivazione / Luogo" value={mot} onChangeText={setMot} multiline placeholder={tip === 'FSL' ? 'es. Stage, Via Roma 1 – Torino' : 'es. Open day università, Aula Magna'} />

            <Field label="Ore effettuate" value={eff} onChangeText={setEffective} keyboardType="decimal-pad" placeholder="0" />
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: -6, marginBottom: 8 }}>
              {QUICK.map((q) => <Chip key={q} text={`${q} h`} on={eff === q} onPress={() => setEffective(q)} />)}
            </View>

            <Field
              label="Ore registrate"
              value={reg}
              onChangeText={(v) => { setReg(v); setRegTouched(true); }}
              keyboardType="decimal-pad"
              placeholder="uguali alle effettuate"
              hint="Le ore riconosciute/validate. Se non diverse, restano uguali alle effettuate."
            />

            <Btn title="Salva" onPress={save} />
            {entry ? <Btn title="Elimina registrazione" kind="danger" onPress={remove} style={{ marginTop: 10 }} /> : null}
            <View style={{ height: 30 }} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}
