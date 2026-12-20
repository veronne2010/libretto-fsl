import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, View } from 'react-native';
import { Text } from './src/Text';
import { StatusBar } from 'expo-status-bar';
import { useFonts, TitilliumWeb_400Regular, TitilliumWeb_600SemiBold, TitilliumWeb_700Bold } from '@expo-google-fonts/titillium-web';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Logo } from './src/components/Logo';
import { Icon } from './src/ui';
import { C } from './src/theme';
import { AppData, Entry, Metric } from './src/types';
import { knownEnti, loadData, saveData } from './src/store';
import { Registro } from './src/screens/Registro';
import { Riepilogo } from './src/screens/Riepilogo';
import { Frontespizio } from './src/screens/Frontespizio';
import { Esporta } from './src/screens/Esporta';
import { EntryForm } from './src/screens/EntryForm';
import { buildSummary } from './src/widget/summary';
import { syncWidgets } from './src/widget/sync';

type Tab = 'registro' | 'riepilogo' | 'frontespizio' | 'pdf';
const TABS: { id: Tab; label: string; icon: 'book' | 'chart' | 'user' | 'file' }[] = [
  { id: 'registro', label: 'Registro', icon: 'book' },
  { id: 'riepilogo', label: 'Riepilogo', icon: 'chart' },
  { id: 'frontespizio', label: 'Frontespizio', icon: 'user' },
  { id: 'pdf', label: 'PDF', icon: 'file' },
];

export default function App() {
  const [fontsLoaded] = useFonts({ TitilliumWeb_400Regular, TitilliumWeb_600SemiBold, TitilliumWeb_700Bold });
  const [data, setData] = useState<AppData | null>(null);
  const [tab, setTab] = useState<Tab>('registro');
  const [metric, setMetric] = useState<Metric>('effettuate');
  const [editing, setEditing] = useState<{ entry: Entry | null } | null>(null);

  useEffect(() => { loadData().then(setData); }, []);
  useEffect(() => {
    if (!data) return;
    saveData(data);
    syncWidgets(buildSummary(data)); // aggiorna i widget della home
  }, [data]);

  // tocco sul widget: librettofsl://nuova apre direttamente il modulo "Nuova registrazione"
  useEffect(() => {
    const open = (url?: string | null) => {
      if (url && url.includes('nuova')) { setTab('registro'); setEditing({ entry: null }); }
    };
    Linking.getInitialURL().then(open).catch(() => {});
    const sub = Linking.addEventListener('url', (e) => open(e.url));
    return () => sub.remove();
  }, []);

  const update = useCallback((fn: (d: AppData) => AppData) => setData((d) => (d ? fn(d) : d)), []);
  const year = useMemo(() => data?.years.find((y) => y.id === data.currentYearId) ?? data?.years[0], [data]);

  if (!fontsLoaded || !data || !year)
    return <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator color={C.primary} /></View>;

  const patchEntries = (fn: (e: Entry[]) => Entry[]) =>
    update((d) => ({ ...d, years: d.years.map((y) => (y.id === year.id ? { ...y, entries: fn(y.entries) } : y)) }));

  const save = (e: Entry) => {
    patchEntries((list) => (list.some((x) => x.id === e.id) ? list.map((x) => (x.id === e.id ? e : x)) : [...list, e]));
    setEditing(null);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }} edges={['top', 'bottom']}>
        <StatusBar style="dark" />
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, gap: 12 }}>
          <Logo size={42} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 19, fontWeight: '800', color: C.text }}>Libretto FSL</Text>
            <Text style={{ color: C.muted, fontSize: 12 }} numberOfLines={1}>
              {data.profile.studente || 'Studente'} · {year.classe}{year.sezione ? ` ${year.sezione}` : ''} · {year.annoDa}/{year.annoA}
            </Text>
          </View>
        </View>

        <View style={{ flex: 1 }}>
          {tab === 'registro' && <Registro year={year} onAdd={() => setEditing({ entry: null })} onEdit={(entry) => setEditing({ entry })} />}
          {tab === 'riepilogo' && <Riepilogo data={data} year={year} metric={metric} setMetric={setMetric} />}
          {tab === 'frontespizio' && <Frontespizio data={data} year={year} update={update} />}
          {tab === 'pdf' && <Esporta data={data} year={year} metric={metric} />}
        </View>

        <View style={{ flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: C.line }}>
          {TABS.map((t) => (
            <Pressable key={t.id} onPress={() => setTab(t.id)} style={{ flex: 1, alignItems: 'center', paddingVertical: 8, gap: 2 }}>
              <Icon name={t.icon} color={tab === t.id ? C.primary : '#98A2B3'} size={22} />
              <Text style={{ fontSize: 11, fontWeight: '700', color: tab === t.id ? C.primary : '#98A2B3' }}>{t.label}</Text>
            </Pressable>
          ))}
        </View>

        {editing && (
          <EntryForm
            entry={editing.entry}
            enti={knownEnti(data)}
            onSave={save}
            onDelete={(id) => { patchEntries((l) => l.filter((x) => x.id !== id)); setEditing(null); }}
            onClose={() => setEditing(null)}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
