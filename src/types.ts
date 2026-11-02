export type Tipologia = 'Orientamento' | 'FSL';
export type Classe = 'Terza' | 'Quarta' | 'Quinta';
export type Metric = 'effettuate' | 'registrate';

/** Una riga del registro (colonne: Data, Motivazione/Luogo/Ente, Tipologia, Ore effettuate, Ore registrate; la Firma è un timbro + firma autografa dello studente sul cartaceo) */
export interface Entry {
  id: string;
  data: string; // yyyy-mm-dd
  motivazione: string; // Motivazione / Luogo
  ente: string; // Laboratorio / Ente ospitante (solo FSL)
  tipologia: Tipologia;
  oreEffettuate: number;
  oreRegistrate: number;
}

/** Un libretto = un anno scolastico (frontespizio + registro + riepilogo) */
export interface SchoolYear {
  id: string;
  istituto: string;
  classe: Classe;
  sezione: string;
  annoDa: string;
  annoA: string;
  docenteTutor: string;
  entries: Entry[];
}

export interface Profile {
  studente: string;
  email: string;
  telefono: string;
}

export interface AppData {
  profile: Profile;
  years: SchoolYear[];
  currentYearId: string;
}
