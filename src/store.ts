import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppData, Classe, Entry, Metric, SchoolYear } from './types';

const KEY = 'libretto-fsl-v1';
export const ROWS_PER_PAGE = 13; // righe per pagina del registro nel libretto stampato
export const LAB_SLOTS = 24; // 12 righe x 2 colonne nella tabella laboratori/enti
export const CLASSI: Classe[] = ['Terza', 'Quarta', 'Quinta'];

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function isoToDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}
export function dateToISO(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function fmtDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}
export function fmtHours(n: number): string {
  return String(Math.round(n * 100) / 100).replace('.', ',');
}
export function parseHours(s: string): number | null {
  const v = parseFloat(s.trim().replace(',', '.'));
  return Number.isFinite(v) && v >= 0 ? v : null;
}

export function newYear(prev?: SchoolYear): SchoolYear {
  const now = new Date();
  const start = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
  const next: Record<Classe, Classe> = { Terza: 'Quarta', Quarta: 'Quinta', Quinta: 'Quinta' };
  const da = prev ? String(Number(prev.annoDa) + 1) : String(start);
  return {
    id: uid(),
    istituto: prev?.istituto ?? '',
    classe: prev ? next[prev.classe] : 'Terza',
    sezione: prev?.sezione ?? '',
    annoDa: da,
    annoA: String(Number(da) + 1),
    docenteTutor: prev?.docenteTutor ?? '',
    entries: [],
  };
}

export function defaultData(): AppData {
  const y = newYear();
  return { profile: { studente: '', email: '', telefono: '' }, years: [y], currentYearId: y.id };
}

export async function loadData(): Promise<AppData> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) {
      const d = JSON.parse(raw) as AppData;
      if (d.years?.length) return d;
    }
  } catch {}
  return defaultData();
}
export async function saveData(d: AppData): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(d));
  } catch {}
}

export const sortedEntries = (y: SchoolYear): Entry[] =>
  [...y.entries].sort((a, b) => a.data.localeCompare(b.data) || a.id.localeCompare(b.id));

const hours = (e: Entry, m: Metric) => (m === 'effettuate' ? e.oreEffettuate : e.oreRegistrate);

/** Tabella "Complessivo delle ore effettuate": righe Orientamento/FSL, colonne Terza/Quarta/Quinta/Totale */
export function totalsTable(years: SchoolYear[], m: Metric) {
  const out = {
    Orientamento: { Terza: 0, Quarta: 0, Quinta: 0, Totale: 0 },
    FSL: { Terza: 0, Quarta: 0, Quinta: 0, Totale: 0 },
  };
  for (const y of years)
    for (const e of y.entries) {
      const h = hours(e, m);
      out[e.tipologia][y.classe] += h;
      out[e.tipologia].Totale += h;
    }
  return out;
}

/** Tabella "Laboratori / Enti ospitanti per questo anno scolastico e monte ore" (solo FSL) */
export function labsTable(y: SchoolYear, m: Metric): { nome: string; ore: number }[] {
  const map = new Map<string, { nome: string; ore: number }>();
  for (const e of y.entries) {
    if (e.tipologia !== 'FSL') continue;
    const nome = e.ente.trim();
    if (!nome) continue;
    const k = nome.toLowerCase();
    const cur = map.get(k) ?? { nome, ore: 0 };
    cur.ore += hours(e, m);
    map.set(k, cur);
  }
  return [...map.values()].sort((a, b) => a.nome.localeCompare(b.nome));
}

export function knownEnti(d: AppData): string[] {
  const s = new Map<string, string>();
  d.years.forEach((y) => y.entries.forEach((e) => e.ente.trim() && s.set(e.ente.trim().toLowerCase(), e.ente.trim())));
  return [...s.values()].sort();
}

/** Testo della colonna "Motivazione / Luogo / Ente Ospitante" */
export const cellText = (e: Entry) => [e.ente.trim(), e.motivazione.trim()].filter(Boolean).join(' – ');
