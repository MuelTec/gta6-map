import type { MasterId } from '../types';
import { GTA_CATS, type GtaCat } from './gtacats';
import { VCML_CATS } from './vcmlcats';

export interface MasterMeta {
  label: string;
  emoji: string;
  color: string;
  subs: string[];
}

/** Subcategorias de uma categoria principal (ordem: próprias primeiro). */
function subsOf(master: MasterId): string[] {
  const subs = Object.entries(VCML_CATS)
    .filter(([, c]) => c.master === master)
    .map(([id]) => id);
  // marcadores criados à mão pelo usuário
  if (master === 'dinheiro') subs.unshift('dinheiro', 'arma');
  return subs;
}

/** Categorias principais (o que o usuário liga/desliga no painel).
 *  Grupos do VCML Maps / Open GTA 6 Map. */
export const MASTER_META: Record<MasterId, MasterMeta> = {
  colecionaveis: {
    label: 'Colecionáveis',
    emoji: '🃏',
    color: '#ffd166',
    subs: subsOf('colecionaveis'),
  },
  atividades: {
    label: 'Atividades',
    emoji: '🏁',
    color: '#06d6a0',
    subs: subsOf('atividades'),
  },
  dinheiro: {
    label: 'Dinheiro e equipamentos',
    emoji: '💵',
    color: '#e9c46a',
    subs: subsOf('dinheiro'),
  },
  estabelecimentos: {
    label: 'Estabelecimentos e locais',
    emoji: '🏪',
    color: '#8ecae6',
    subs: subsOf('estabelecimentos'),
  },
  exploracao: {
    label: 'Exploração',
    emoji: '📍',
    color: '#9a8c98',
    subs: subsOf('exploracao'),
  },
};

export const ALL_MASTERS: MasterId[] = [
  'colecionaveis', 'atividades', 'dinheiro', 'estabelecimentos', 'exploracao',
];

/** Todas as subcategorias (as 52 do mapa + as criadas à mão). */
export const ALL_SUBS: string[] = Object.values(MASTER_META).flatMap((m) => m.subs);

/** Categorias antigas (gta6route) que sobraram em marcadores criados
 *  pelo usuário antes da migração para os dados do Open GTA 6 Map. */
const LEGACY_MASTER: Record<string, MasterId> = {
  car: 'colecionaveis', egg: 'colecionaveis',
  cofre: 'dinheiro', guns: 'dinheiro',
  // lojas/serviços e transporte (removidos do mapa em 2026-11)
  fence: 'estabelecimentos', clothes: 'estabelecimentos', shoes: 'estabelecimentos',
  hair: 'estabelecimentos', tattoos: 'estabelecimentos', electronics: 'estabelecimentos',
  store: 'estabelecimentos', shop: 'estabelecimentos', food: 'estabelecimentos',
  bar: 'estabelecimentos', club: 'estabelecimentos', gas: 'estabelecimentos',
  modshop: 'estabelecimentos', spray: 'estabelecimentos', carwash: 'estabelecimentos',
  airport: 'estabelecimentos', train: 'estabelecimentos', metro: 'estabelecimentos',
  bus: 'estabelecimentos', marina: 'estabelecimentos',
  // categoria principal antiga que virou subcategoria
  arma: 'dinheiro', dinero: 'dinheiro',
  military: 'estabelecimentos', police: 'estabelecimentos', hospital: 'estabelecimentos',
  landmark: 'estabelecimentos', gov: 'estabelecimentos', industry: 'estabelecimentos',
  infra: 'estabelecimentos', home: 'estabelecimentos',
  sport: 'atividades', fun: 'atividades',
};

/** Mapeia uma categoria principal antiga (localStorage) para a nova. */
export function migrateMaster(m: string): MasterId {
  if (ALL_MASTERS.includes(m as MasterId)) return m as MasterId;
  const legacy: Record<string, MasterId> = {
    carros: 'colecionaveis', cofres: 'dinheiro', armas: 'dinheiro',
    dinheiro: 'dinheiro', lojas: 'estabelecimentos', transporte: 'estabelecimentos',
    outros: 'exploracao',
  };
  return legacy[m] ?? 'exploracao';
}

/** Rótulos PT-BR das subcategorias próprias e legadas (o resto vem do VCML). */
export const SUB_LABELS: Record<string, string> = {
  arma: 'Arma',
  dinheiro: 'Dinheiro',
  car: 'Carros raros',
  egg: 'Easter eggs',
  cofre: 'Cofres e bancos',
  guns: 'Lojas de armas',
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

/** Rótulo da subcategoria (própria → VCML → gta6route → o próprio id). */
export function subLabel(sub: string): string {
  return SUB_LABELS[sub] ?? VCML_CATS[sub]?.name ?? GTA_CATS[sub]?.name ?? sub;
}

/** Busca sem acento/caixa-alta. */
export function normalize(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

// ── Ícones e cores por subcategoria ──────────────────────────────────────────

/** Categorias próprias (marcadores criados à mão): dinheiro e arma solta. */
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

/** Dados da categoria (cor + ícone), se existir. */
export function gtaCat(sub: string): GtaCat | undefined {
  return EXTRA_CATS[sub] ?? GTA_CATS[sub];
}

/** Categoria principal a partir da subcategoria (para locais criados pelo usuário). */
export function masterForSub(sub: string): MasterId {
  if (EXTRA_CATS[sub]) return 'dinheiro';
  const v = VCML_CATS[sub];
  if (v) return v.master;
  return LEGACY_MASTER[sub] ?? 'exploracao';
}

/** Cor do marcador: cor da subcategoria, senão a da categoria principal. */
export function subColor(sub: string, master: MasterId): string {
  return (
    EXTRA_CATS[sub]?.color ??
    VCML_CATS[sub]?.color ??
    GTA_CATS[sub]?.color ??
    MASTER_META[master]?.color ??
    '#888'
  );
}

function svgIcon(inner: string, size: number): string {
  return (
    `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" ` +
    `stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" ` +
    `aria-hidden="true" focusable="false">${inner}</svg>`
  );
}

/** Ícone do marcador: SVG de linha (próprio/gta6route) ou emoji (VCML).
 *  Sem ícone categórico, cai para o emoji da categoria principal. */
export function subIconHtml(sub: string, master: MasterId, size = 17): string {
  const extra = EXTRA_CATS[sub];
  if (extra?.icon) return svgIcon(extra.icon, size);
  const v = VCML_CATS[sub];
  if (v) return `<span>${v.icon}</span>`;
  const g = GTA_CATS[sub];
  if (g?.icon) return svgIcon(g.icon, size);
  return `<span>${MASTER_META[master]?.emoji ?? '📍'}</span>`;
}
