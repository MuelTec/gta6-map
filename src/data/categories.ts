import type { MasterId } from '../types';
import { GTA_CATS, type GtaCat } from './gtacats';

export interface MasterMeta {
  label: string;
  emoji: string;
  color: string;
  subs: string[];
}

/** Categorias principais (o que o usuário liga/desliga no painel).
 * Cores alinhadas à paleta do gta6route quando existe 1:1 (car, egg, guns). */
export const MASTER_META: Record<MasterId, MasterMeta> = {
  carros: {
    label: 'Carros raros',
    emoji: '🚗',
    color: '#e08a00',
    subs: ['car'],
  },
  colecionaveis: {
    label: 'Easter eggs',
    emoji: '💎',
    color: '#ff2d8a',
    subs: ['egg'],
  },
  cofres: {
    label: 'Cofres e bancos',
    emoji: '🔐',
    color: '#fbbf24',
    subs: ['cofre'],
  },
  armas: {
    label: 'Armas',
    emoji: '🔫',
    color: '#dc2626',
    subs: ['guns', 'arma'],
  },
  dinheiro: {
    label: 'Dinheiro',
    emoji: '💵',
    color: '#22c55e',
    subs: ['dinheiro'],
  },
  outros: {
    label: 'Outros locais',
    emoji: '📍',
    color: '#94a3b8',
    subs: [
      'safehouse', 'military', 'police', 'hospital', 'sport', 'race', 'fun',
      'landmark', 'hotel', 'curio', 'nature', 'gov', 'industry', 'infra',
      'home', 'other',
    ],
  },
};

export const ALL_MASTERS: MasterId[] = [
  'carros', 'colecionaveis', 'cofres', 'armas', 'dinheiro', 'outros',
];

/** Rótulos PT-BR das subcategorias (origem: gta6route.com + categorias próprias). */
export const SUB_LABELS: Record<string, string> = {
  car: 'Carros raros',
  egg: 'Easter eggs',
  cofre: 'Cofres e bancos',
  guns: 'Lojas de armas',
  arma: 'Arma',
  dinheiro: 'Dinheiro',
  safehouse: 'Esconderijos',
  military: 'Militar e Forças Armadas',
  sport: 'Esportes',
  race: 'Pistas de corrida',
  fun: 'Diversão e eventos',
  police: 'Polícia e prisões',
  hospital: 'Hospitais',
  landmark: 'Pontos turísticos',
  hotel: 'Hotéis',
  curio: 'Curiosidades',
  nature: 'Natureza',
  gov: 'Prédios públicos',
  industry: 'Indústria e torres',
  infra: 'Pontes e estações',
  home: 'Residências e escritórios',
  other: 'Outros locais',
};

/** Busca sem acento/caixa-alta. */
export function normalize(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

// ── Ícones e cores do gta6route (por subcategoria) ────────────────────────────

/** Categorias próprias (não existem no gta6route): dinheiro e arma solta. */
const EXTRA_CATS: Record<string, GtaCat> = {
  dinheiro: {
    id: 'dinheiro',
    name: 'Dinheiro',
    one: 'Dinheiro',
    color: '#22c55e',
    // nota (lucide "banknote")
    icon:
      '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/>' +
      '<path d="M6 12h.01"/><path d="M18 12h.01"/>',
  },
  arma: {
    id: 'arma',
    name: 'Arma',
    one: 'Arma',
    color: '#dc2626',
    // pistola simples (corpo + punho + gatilho)
    icon:
      '<rect width="14" height="5" x="3" y="7" rx="1.5"/>' +
      '<path d="M9 12l-1.5 5H12l1-5"/><path d="M13 12v2"/>',
  },
};

/** Dados da categoria no estilo do gta6route (cor + ícone SVG), se existir. */
export function gtaCat(sub: string): GtaCat | undefined {
  return GTA_CATS[sub] ?? EXTRA_CATS[sub];
}

/** Categoria principal a partir da subcategoria (para locais criados pelo usuário). */
export function masterForSub(sub: string): MasterId {
  for (const [id, meta] of Object.entries(MASTER_META)) {
    if (meta.subs.includes(sub)) return id as MasterId;
  }
  return 'outros';
}

/** Cor do marcador: cor da subcategoria no gta6route, senão a da categoria principal. */
export function subColor(sub: string, master: MasterId): string {
  return gtaCat(sub)?.color ?? MASTER_META[master]?.color ?? '#888';
}

/** Ícone de linha branco (24×24) da categoria — mesmo traço do gta6route.
 *  Sem ícone categórico, cai para o emoji da categoria principal. */
export function subIconHtml(sub: string, master: MasterId, size = 17): string {
  const cat = gtaCat(sub);
  if (cat?.icon) {
    return (
      `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" ` +
      `stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" ` +
      `aria-hidden="true" focusable="false">${cat.icon}</svg>`
    );
  }
  return `<span>${MASTER_META[master]?.emoji ?? '📍'}</span>`;
}
