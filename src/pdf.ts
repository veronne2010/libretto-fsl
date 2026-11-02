import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { LOGO_SVG } from './logoSvg';
import { FONT_CSS } from './fontData';
import { AppData, Entry, Metric, SchoolYear } from './types';
import { LAB_SLOTS, ROWS_PER_PAGE, cellText, fmtDate, fmtHours, labsTable, sortedEntries, totalsTable } from './store';

export interface PdfOptions {
  /** false = stampa solo fronte (numero pagina sempre a destra); true = fronte/retro (dispari a destra, pari a sinistra) */
  duplex: boolean;
  /** numero minimo di pagine di registro (le righe in più restano vuote, da compilare a mano) */
  minPages: number;
  metric: Metric;
  /** stampa i due timbri nella colonna Firma delle righe compilate */
  stamps: boolean;
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const CSS = `
@page { size: 297mm 210mm; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #fff; }
body { font-family: 'Titillium Web', Helvetica, Arial, sans-serif; color: #000; -webkit-print-color-adjust: exact; }
.page { position: relative; width: 297mm; height: 209.6mm; overflow: hidden; page-break-after: always; break-after: page; }
.page:last-child { page-break-after: auto; break-after: auto; }
.abs { position: absolute; }
.lbl { position: absolute; display: flex; align-items: center; justify-content: flex-end; font-size: 3.7mm; text-transform: uppercase; }
.box { position: absolute; border: 0.25mm solid #000; display: flex; align-items: center; padding: 0 2mm; font-size: 3.8mm; overflow: hidden; white-space: nowrap; }
.title { position: absolute; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 7.4mm; text-transform: uppercase; white-space: nowrap; }
table { border-collapse: collapse; table-layout: fixed; }
td, th { border: 0.25mm solid #000; font-size: 2.9mm; overflow: hidden; }
th { font-weight: 700; height: 5.4mm; }
.reg td { height: 11.97mm; text-align: center; vertical-align: middle; }
.reg td.l { text-align: left; padding: 0 1.5mm; font-size: 3mm; line-height: 1.15; }
.reg td.tip { line-height: 4.3mm; font-size: 2.9mm; }
.reg td.firma { position: relative; padding: 0; }
.st { position: absolute; inset: 0.8mm; display: flex; gap: 1mm; }
.s1, .s2 { flex: 1; border: 0.15mm solid #1a2f7a; border-radius: 0.8mm; position: relative; overflow: hidden; }
.s1 { color: #1a2f7a; font-size: 1.95mm; line-height: 2.2mm; text-align: center; padding: 0.3mm 0.6mm; display: flex; align-items: center; justify-content: center; }
.s2 { color: #000; font-size: 2.2mm; line-height: 2.4mm; padding: 0.5mm 0.8mm; border-color: #000; }
.s2 .ln { position: absolute; left: 1mm; right: 1mm; bottom: 1.4mm; border-bottom: 0.2mm solid #000; }
.pn { position: absolute; bottom: 8mm; font-size: 3.2mm; }
.sum td, .sum th { height: 6.6mm; text-align: center; font-weight: 400; font-size: 3mm; }
.sum td.l { text-align: left; padding: 0 1.2mm; }
.t1 td, .t1 th { height: 6.5mm; }
.h { position: absolute; font-size: 3.2mm; text-transform: uppercase; }
`;

// ---------- Copertina (coordinate prese dal modello: tela 1300 x 919) ----------
const CW = 1300, CH = 919;
const rect = (x1: number, y1: number, x2: number, y2: number) =>
  `left:${(x1 / CW) * 100}%;top:${(y1 / CH) * 100}%;width:${((x2 - x1) / CW) * 100}%;height:${((y2 - y1) / CH) * 100}%`;
const label = (text: string, rightX: number, cy: number, leftX = 20) =>
  `<div class="lbl" style="${rect(leftX, cy - 16, rightX, cy + 16)}">${text}</div>`;
const box = (x1: number, y1: number, x2: number, y2: number, v: string) =>
  `<div class="box" style="${rect(x1, y1, x2, y2)}">${esc(v)}</div>`;

function cover(d: AppData, y: SchoolYear): string {
  return `<div class="page">
  <div class="abs" style="${rect(185, 70, 365, 215)}">${LOGO_SVG.replace('<svg ', '<svg style="width:auto;height:100%;display:block" ')}</div>
  ${label('Istituto', 613, 128, 440)}${box(624, 113, 1035, 143, y.istituto)}
  ${label('Classe', 613, 187, 440)}${box(624, 172, 780, 202, y.classe)}
  ${label('Sezione', 868, 187, 790)}${box(878, 172, 1035, 202, y.sezione)}
  <div class="title" style="${rect(60, 235, 1240, 285)}">Registro dello studente delle ore FSL e Orientamento</div>
  ${label('Studente', 302, 334)}${box(313, 320, 957, 350, d.profile.studente)}
  ${label('Anno scolastico', 302, 392)}${box(313, 378, 469, 408, y.annoDa)}
  <div class="lbl" style="${rect(490, 376, 526, 410)};justify-content:center">/</div>${box(546, 378, 703, 408, y.annoA)}
  ${label('E-mail', 302, 481)}${box(313, 467, 957, 497, d.profile.email)}
  ${label('Telefono', 302, 539)}${box(313, 526, 879, 556, d.profile.telefono)}
  ${label('Docente tutor', 302, 628)}${box(313, 614, 957, 644, y.docenteTutor)}
</div>`;
}

// ---------- Registro ----------
const STAMPS = `<div class="st"><div class="s1">firma autografa sostituita a mezzo stampa ai sensi dell’art. 3 comma 2 del d.lgs. 39/93</div><div class="s2">Firma dello studente:<span class="ln"></span></div></div>`;

function registerPage(rows: (Entry | null)[], n: number, duplex: boolean, stamps: boolean): string {
  const trs = rows
    .map((e) => {
      if (!e)
        return `<tr><td></td><td class="l"></td><td class="tip">[...] Orientamento<br>[...] FSL</td><td></td><td></td><td class="firma"></td></tr>`;
      const o = e.tipologia === 'Orientamento';
      return `<tr><td>${fmtDate(e.data)}</td><td class="l">${esc(cellText(e))}</td>
        <td class="tip">${o ? '[X]' : '[&nbsp;&nbsp;]'} Orientamento<br>${o ? '[&nbsp;&nbsp;]' : '[X]'} FSL</td>
        <td>${fmtHours(e.oreEffettuate)}</td><td>${fmtHours(e.oreRegistrate)}</td><td class="firma">${stamps ? STAMPS : ''}</td></tr>`;
    })
    .join('');
  const left = duplex && n % 2 === 0;
  return `<div class="page">
  <table class="reg abs" style="left:2.1%;top:9.2%;width:95.6%">
    <colgroup><col style="width:11%"><col style="width:33%"><col style="width:11%"><col style="width:11%"><col style="width:11%"><col style="width:23%"></colgroup>
    <tr><th>Data</th><th>Motivazione / Luogo / Ente Ospitante</th><th>Tipologia</th><th>Ore Effettuate</th><th>Ore Registrate</th><th>Firma</th></tr>
    ${trs}
  </table>
  <div class="pn" style="${left ? 'left:6.2mm' : 'right:6.2mm'}">${n}</div>
</div>`;
}

// ---------- Legenda + riepilogo (tela 819 x 579) ----------
const SW = 819, SH = 579;
const srect = (x1: number, y1: number, x2: number, y2: number) =>
  `left:${(x1 / SW) * 100}%;top:${(y1 / SH) * 100}%;width:${((x2 - x1) / SW) * 100}%`;
const num = (v: number) => (v > 0 ? fmtHours(v) : '');

function summary(d: AppData, y: SchoolYear, m: Metric): string {
  const t = totalsTable(d.years, m);
  const labs = labsTable(y, m);
  const n = Math.max(LAB_SLOTS / 2, Math.ceil(labs.length / 2));
  let lr = '';
  for (let i = 0; i < n; i++) {
    const a = labs[i], b = labs[n + i];
    lr += `<tr><td class="l">${a ? esc(a.nome) : ''}</td><td>${a ? fmtHours(a.ore) : ''}</td><td class="l">${b ? esc(b.nome) : ''}</td><td>${b ? fmtHours(b.ore) : ''}</td></tr>`;
  }
  const row = (k: 'Orientamento' | 'FSL') =>
    `<tr><td class="l">${k === 'FSL' ? 'FSL' : 'ORIENTAMENTO'}</td><td>${num(t[k].Terza)}</td><td>${num(t[k].Quarta)}</td><td>${num(t[k].Quinta)}</td><td>${num(t[k].Totale)}</td></tr>`;
  return `<div class="page">
  <div class="h" style="${srect(51, 52, 700, 70)};font-weight:700">Legenda</div>
  <div class="h" style="${srect(51, 71, 700, 88)}">- ORIENTA. = INDICA ORE DI ORIENTAMENTO ORGANIZZATE DALLA SCUOLA</div>
  <div class="h" style="${srect(51, 89, 700, 106)}">- FSL = INDICA ORE DI FORMAZIONE SCUOLA LAVORO</div>
  <div class="h" style="${srect(100, 126, 700, 143)}">Complessivo delle ore effettuate</div>
  <table class="sum t1 abs" style="${srect(98, 163, 586, 219)}">
    <colgroup><col style="width:20%"><col style="width:20%"><col style="width:20%"><col style="width:20%"><col style="width:20%"></colgroup>
    <tr><th></th><th>TERZA</th><th>QUARTA</th><th>QUINTA</th><th>TOTALE</th></tr>${row('Orientamento')}${row('FSL')}
  </table>
  <div class="h" style="${srect(100, 237, 760, 254)}">Laboratori / Enti ospitanti per questo anno scolastico e monte ore</div>
  <table class="sum abs" style="${srect(98, 273, 684, 514)}">
    <colgroup><col style="width:33.3%"><col style="width:16.7%"><col style="width:33.3%"><col style="width:16.7%"></colgroup>
    <tr><th>LABORATORIO / OSPITANTE</th><th>ORE COMPLESSIVE</th><th>LABORATORIO / OSPITANTE</th><th>ORE COMPLESSIVE</th></tr>${lr}
  </table>
</div>`;
}

// ---------- Documento completo ----------
export function pagesNeeded(y: SchoolYear, minPages: number) {
  return Math.max(1, minPages, Math.ceil(y.entries.length / ROWS_PER_PAGE));
}

export function buildHtml(d: AppData, y: SchoolYear, o: PdfOptions): string {
  const entries = sortedEntries(y);
  const nPages = pagesNeeded(y, o.minPages);
  const pages: string[] = [cover(d, y)];
  if (o.duplex) pages.push('<div class="page"></div>'); // retro copertina bianco: il registro parte da pagina 1 (destra)
  for (let p = 0; p < nPages; p++) {
    const rows: (Entry | null)[] = [];
    for (let r = 0; r < ROWS_PER_PAGE; r++) rows.push(entries[p * ROWS_PER_PAGE + r] ?? null);
    pages.push(registerPage(rows, p + 1, o.duplex, o.stamps));
  }
  pages.push(summary(d, y, o.metric));
  return `<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><style>${FONT_CSS}${CSS}</style></head><body>${pages.join('')}</body></html>`;
}

const A4_LANDSCAPE = { width: 842, height: 595 };

export async function sharePdf(d: AppData, y: SchoolYear, o: PdfOptions) {
  const { uri } = await Print.printToFileAsync({ html: buildHtml(d, y, o), ...A4_LANDSCAPE });
  if (await Sharing.isAvailableAsync())
    await Sharing.shareAsync(uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: 'Libretto FSL' });
  return uri;
}

export async function printPdf(d: AppData, y: SchoolYear, o: PdfOptions) {
  await Print.printAsync({ html: buildHtml(d, y, o), orientation: Print.Orientation.landscape, ...A4_LANDSCAPE });
}
