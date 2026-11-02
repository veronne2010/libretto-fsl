import React, { useState } from 'react';
import { Alert, ScrollView, Switch, View } from 'react-native';
import { Text } from '../Text';
import { Btn, Card, Label, Segmented } from '../ui';
import { C } from '../theme';
import { AppData, Metric, SchoolYear } from '../types';
import { printPdf, pagesNeeded, sharePdf } from '../pdf';
import { ROWS_PER_PAGE } from '../store';

export function Esporta({ data, year, metric }: { data: AppData; year: SchoolYear; metric: Metric }) {
  const [duplex, setDuplex] = useState<'single' | 'duplex'>('single');
  const [extra, setExtra] = useState(0);
  const [stamps, setStamps] = useState(true);
  const [busy, setBusy] = useState(false);
  const opts = { duplex: duplex === 'duplex', minPages: extra, metric, stamps };
  const pages = pagesNeeded(year, extra);

  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    try { await fn(); } catch (e: any) { Alert.alert('Errore', String(e?.message ?? e)); } finally { setBusy(false); }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontWeight: '800', fontSize: 16, color: C.text, marginBottom: 4 }}>Libretto in PDF (A4 orizzontale)</Text>
      <Text style={{ color: C.muted, marginBottom: 14 }}>
        Frontespizio, registro ({ROWS_PER_PAGE} righe per pagina) e pagina finale con legenda, riepilogo Terza/Quarta/Quinta e laboratori/enti: identici al modello cartaceo.
      </Text>

      <Label>Stampa</Label>
      <Segmented value={duplex} onChange={setDuplex} options={[{ value: 'single', label: 'Solo fronte' }, { value: 'duplex', label: 'Fronte-retro' }]} />
      <Card>
        <Text style={{ color: C.text }}>
          {duplex === 'single'
            ? 'Numero di pagina sempre in basso a destra.'
            : 'Numero di pagina a destra sulle pagine dispari e a sinistra sulle pari. Dietro la copertina viene inserita una pagina bianca, così il registro parte da pagina 1 sul fronte.'}
        </Text>
      </Card>

      <Label>Colonna Firma</Label>
      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <Text style={{ color: C.text, flex: 1 }}>Stampa i timbri “firma autografa sostituita a mezzo stampa…” e “Firma dello studente” nelle righe compilate.</Text>
          <Switch value={stamps} onValueChange={setStamps} trackColor={{ true: C.primary }} />
        </View>
      </Card>

      <Label>Pagine di registro</Label>
      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Btn title="−" kind="soft" onPress={() => setExtra(Math.max(0, (extra || pages) - 1))} style={{ width: 56 }} />
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 26, fontWeight: '800', color: C.text }}>{pages}</Text>
            <Text style={{ color: C.muted, fontSize: 12 }}>{year.entries.length} righe usate su {pages * ROWS_PER_PAGE}</Text>
          </View>
          <Btn title="+" kind="soft" onPress={() => setExtra((extra || pages) + 1)} style={{ width: 56 }} />
        </View>
        <Text style={s2}>Aggiungi pagine vuote se vuoi stampare un libretto da compilare anche a mano.</Text>
      </Card>

      <Btn title={busy ? 'Attendere…' : 'Crea PDF e condividi'} disabled={busy} onPress={() => run(() => sharePdf(data, year, opts))} />
      <Btn title="Stampa" kind="soft" disabled={busy} onPress={() => run(() => printPdf(data, year, opts))} style={{ marginTop: 10 }} />
      <Text style={[s2, { marginTop: 12 }]}>Per stampare in A4 orizzontale scegli “Scala: 100%” / “Dimensioni reali” nella finestra di stampa.</Text>
    </ScrollView>
  );
}
const s2 = { color: C.muted, fontSize: 12, marginTop: 8 } as const;
