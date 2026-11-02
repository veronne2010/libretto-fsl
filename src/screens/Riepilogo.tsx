import React from 'react';
import { ScrollView, View } from 'react-native';
import { Text } from '../Text';
import { Card, Label, Segmented } from '../ui';
import { C } from '../theme';
import { AppData, Metric, SchoolYear } from '../types';
import { LAB_SLOTS, fmtHours, labsTable, totalsTable } from '../store';

const cell = (w: number | string, bold?: boolean, left?: boolean) => ({
  width: w as any, paddingVertical: 9, paddingHorizontal: 6, textAlign: left ? ('left' as const) : ('center' as const),
  fontWeight: bold ? ('800' as const) : ('400' as const), color: C.text, fontSize: 13,
});
const num = (v: number) => (v > 0 ? fmtHours(v) : '–');

export function Riepilogo({ data, year, metric, setMetric }: { data: AppData; year: SchoolYear; metric: Metric; setMetric: (m: Metric) => void }) {
  const t = totalsTable(data.years, metric);
  const labs = labsTable(year, metric);
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Label>Conta le ore</Label>
      <Segmented value={metric} onChange={setMetric} options={[{ value: 'effettuate', label: 'Effettuate' }, { value: 'registrate', label: 'Registrate' }]} />

      <Text style={{ fontWeight: '800', fontSize: 16, color: C.text, marginBottom: 8 }}>Complessivo delle ore effettuate</Text>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <View style={{ flexDirection: 'row', backgroundColor: C.primarySoft }}>
          {['', 'Terza', 'Quarta', 'Quinta', 'Totale'].map((h, i) => <Text key={i} style={cell('20%', true)}>{h}</Text>)}
        </View>
        {(['Orientamento', 'FSL'] as const).map((k) => (
          <View key={k} style={{ flexDirection: 'row', borderTopWidth: 1, borderTopColor: C.line }}>
            <Text style={cell('20%', true, true)} numberOfLines={1} adjustsFontSizeToFit>{k === 'FSL' ? 'FSL' : 'Orient.'}</Text>
            <Text style={cell('20%')}>{num(t[k].Terza)}</Text>
            <Text style={cell('20%')}>{num(t[k].Quarta)}</Text>
            <Text style={cell('20%')}>{num(t[k].Quinta)}</Text>
            <Text style={cell('20%', true)}>{num(t[k].Totale)}</Text>
          </View>
        ))}
      </Card>
      <Text style={{ color: C.muted, fontSize: 12, marginBottom: 18 }}>
        Somma tutti i libretti (anni scolastici) inseriti nell'app, divisi per classe.
      </Text>

      <Text style={{ fontWeight: '800', fontSize: 16, color: C.text, marginBottom: 2 }}>Laboratori / Enti ospitanti</Text>
      <Text style={{ color: C.muted, fontSize: 12, marginBottom: 8 }}>Anno scolastico {year.annoDa}/{year.annoA} · monte ore per ente (solo FSL)</Text>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <View style={{ flexDirection: 'row', backgroundColor: C.primarySoft }}>
          <Text style={cell('70%', true, true)}>Laboratorio / Ospitante</Text>
          <Text style={cell('30%', true)}>Ore</Text>
        </View>
        {labs.length === 0 && <Text style={{ padding: 14, color: C.muted }}>Nessun ente: compare appena registri ore FSL.</Text>}
        {labs.map((l) => (
          <View key={l.nome} style={{ flexDirection: 'row', borderTopWidth: 1, borderTopColor: C.line }}>
            <Text style={cell('70%', false, true)}>{l.nome}</Text>
            <Text style={cell('30%', true)}>{fmtHours(l.ore)}</Text>
          </View>
        ))}
      </Card>
      {labs.length > LAB_SLOTS && <Text style={{ color: C.danger, fontSize: 12 }}>Gli enti sono più di {LAB_SLOTS}: nel PDF la tabella verrà allungata.</Text>}
    </ScrollView>
  );
}
