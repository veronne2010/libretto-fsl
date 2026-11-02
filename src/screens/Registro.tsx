import React from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { Text } from '../Text';
import { Card } from '../ui';
import { C } from '../theme';
import { Entry, SchoolYear } from '../types';
import { ROWS_PER_PAGE, cellText, fmtDate, fmtHours, sortedEntries, totalsTable } from '../store';

export function Registro({ year, onEdit, onAdd }: { year: SchoolYear; onEdit: (e: Entry) => void; onAdd: () => void }) {
  const list = sortedEntries(year);
  const t = totalsTable([year], 'effettuate');

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={list}
        keyExtractor={(e) => e.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 110 }}
        ListHeaderComponent={
          <View style={{ flexDirection: 'row', gap: 10, marginBottom: 14 }}>
            <Stat label="Orientamento" value={t.Orientamento.Totale} color={C.accent} />
            <Stat label="FSL" value={t.FSL.Totale} color={C.primary} />
            <Stat label="Totale" value={t.Orientamento.Totale + t.FSL.Totale} color={C.ok} />
          </View>
        }
        ListEmptyComponent={
          <Card><Text style={{ color: C.muted, textAlign: 'center', paddingVertical: 20 }}>Nessuna registrazione.{'\n'}Tocca “+ Nuova” per aggiungere la prima riga del libretto.</Text></Card>
        }
        renderItem={({ item, index }) => (
          <>
            {index % ROWS_PER_PAGE === 0 && (
              <Text style={{ fontWeight: '800', color: C.muted, marginBottom: 8, marginTop: index ? 10 : 0, textTransform: 'uppercase', fontSize: 12 }}>
                Pagina {index / ROWS_PER_PAGE + 1} del registro
              </Text>
            )}
            <Pressable onPress={() => onEdit(item)}>
              <Card style={{ marginBottom: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ fontWeight: '800', color: C.text, fontSize: 15 }}>{fmtDate(item.data)}</Text>
                  <View style={{ backgroundColor: item.tipologia === 'FSL' ? C.primarySoft : C.accentSoft, paddingHorizontal: 10, paddingVertical: 3, borderRadius: 99 }}>
                    <Text style={{ fontWeight: '700', fontSize: 12, color: item.tipologia === 'FSL' ? C.primary : '#8A6100' }}>{item.tipologia}</Text>
                  </View>
                </View>
                <Text style={{ color: C.text, marginTop: 6 }} numberOfLines={2}>{cellText(item) || '—'}</Text>
                <View style={{ marginTop: 8 }}>
                  <Text style={{ color: C.muted, fontSize: 13 }}>
                    Effettuate <Text style={{ fontWeight: '800', color: C.text }}>{fmtHours(item.oreEffettuate)}</Text>  ·  Registrate <Text style={{ fontWeight: '800', color: C.text }}>{fmtHours(item.oreRegistrate)}</Text>
                  </Text>
                </View>
              </Card>
            </Pressable>
          </>
        )}
      />
      <Pressable onPress={onAdd} style={{ position: 'absolute', right: 18, bottom: 18, backgroundColor: C.primary, paddingHorizontal: 22, paddingVertical: 15, borderRadius: 99, elevation: 4, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } }}>
        <Text style={{ color: '#fff', fontWeight: '800', fontSize: 16 }}>+ Nuova</Text>
      </Pressable>
    </View>
  );
}

const Stat = ({ label, value, color }: { label: string; value: number; color: string }) => (
  <View style={{ flex: 1, backgroundColor: '#fff', borderRadius: 14, padding: 12, borderWidth: 1, borderColor: C.line, borderTopWidth: 4, borderTopColor: color }}>
    <Text style={{ fontSize: 11, color: C.muted, fontWeight: '700', textTransform: 'uppercase' }}>{label}</Text>
    <Text style={{ fontSize: 24, fontWeight: '800', color: C.text }}>{fmtHours(value)}<Text style={{ fontSize: 13, color: C.muted }}> h</Text></Text>
  </View>
);
