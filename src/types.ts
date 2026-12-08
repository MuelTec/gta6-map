export type MasterId =
  | 'colecionaveis'
  | 'atividades'
  | 'dinheiro'
  | 'estabelecimentos'
  | 'exploracao';

export interface Marker {
  id: string;
  master: MasterId;
  /** subcategoria (ex.: card, safe, weapon…) */
  sub: string;
  cat: string;
  name: string;
  district: string;
  real?: string;
  x: number;
  y: number;
  /** senha/código quando o local tem um */
  code?: string;
  note?: string;
  /** descrição do local (quando a fonte traz uma) */
  desc?: string;
  source?: string;
  /** local criado pelo próprio usuário */
  custom?: boolean;
}

export type CodeKind = 'cofre' | 'missao' | string;

export interface CodeEntry {
  id: string;
  title: string;
  where: string;
  code: string;
  kind: CodeKind;
  /** 1 = senha única; 2,3… = cofres com várias senhas */
  index?: number;
  note?: string;
  markerId?: string;
  source?: string;
}

export interface CodesDoc {
  generatedAt?: string;
  entries: CodeEntry[];
}

export interface Settings {
  hideFound: boolean;
  masters: Record<MasterId, boolean>;
  query: string;
}

export interface ProgressExport {
  app: 'gta6-map';
  version: 1;
  exportedAt: string;
  found: string[];
  /** locais criados pelo usuário (opcional, para compatibilidade com exportações antigas) */
  custom?: Marker[];
  /** ids de locais oficiais removidos pelo usuário */
  removed?: string[];
  /** senhas deixadas pelo usuário por local */
  codes?: Record<string, string>;
  /** ids de locais favoritados com estrela */
  favorites?: string[];
  /** anotações pessoais por local */
  notes?: Record<string, string>;
}
