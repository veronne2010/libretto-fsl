import { AppData } from '../types';
import { fmtHours, totalsTable } from '../store';

/** Dati mostrati dai widget (già formattati) */
export interface WidgetSummary {
  total: string;
  orient: string;
  fsl: string;
  year: string;
}

export function buildSummary(d: AppData): WidgetSummary {
  const y = d.years.find((x) => x.id === d.currentYearId) ?? d.years[0];
  const t = totalsTable([y], 'effettuate');
  return {
    total: fmtHours(t.Orientamento.Totale + t.FSL.Totale),
    orient: fmtHours(t.Orientamento.Totale),
    fsl: fmtHours(t.FSL.Totale),
    year: `${y.annoDa}/${y.annoA} · ${y.classe}${y.sezione ? ' ' + y.sezione : ''}`,
  };
}
