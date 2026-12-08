#!/usr/bin/env node
/**
 * Importa as localizações do VCML Maps (API pública) para o projeto.
 *
 * Fonte dos dados: Open GTA 6 Map (github.com/fbritoferreira/gta6) +
 * landmarks do GTADB — CC BY 4.0. Compilado e traduzido pelo VCML Maps.
 *
 * Coordenadas: a API usa "og6-map-units"; convertemos para unidades de jogo
 * (x = 32·x − 16384, y = −32·y + 16384 — ajuste validado contra os dados
 * antigos do gta6route, erro mediano ~3 unidades).
 *
 * Gera:
 *  - public/data/markers.json  (marcadores + migração de IDs antigos)
 *  - src/data/vcmlcats.ts      (categorias: nome, cor, ícone, grupo)
 *
 * Uso: npm run data
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const API = 'https://vicecitymedialab.com/api/mapa';

/** grupos do VCML → nossa categoria principal */
const GROUP_MASTER = {
  'Colecionáveis': 'colecionaveis',
  'Atividades': 'atividades',
  'Dinheiro e equipamentos': 'dinheiro',
  'Estabelecimentos e locais': 'estabelecimentos',
  'Exploração': 'exploracao',
};

/** og6-map-units → unidades de jogo */
const toGameX = (x) => Math.round(32 * x - 16384);
const toGameY = (y) => Math.round(-32 * y + 16384);

const norm = (s) =>
  String(s || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// ── busca dados ──────────────────────────────────────────────────────────────
const res = await fetch(API);
if (!res.ok) throw new Error(`API do VCML: HTTP ${res.status}`);
const doc = await res.json();
if (!Array.isArray(doc.markers) || !Array.isArray(doc.categories)) {
  throw new Error('resposta inesperada da API (sem markers/categories)');
}
console.log(`API OK — revisão ${doc.revision}, ${doc.markers.length} marcadores, ${doc.categories.length} categorias`);

const regionName = new Map((doc.regions || []).map((r) => [r.id, r.name]));

// ── categorias → src/data/vcmlcats.ts ───────────────────────────────────────
const cats = {};
for (const c of doc.categories) {
  const master = GROUP_MASTER[c.group];
  if (!master) throw new Error(`grupo desconhecido no VCML: "${c.group}"`);
  cats[c.id] = { name: c.label, color: c.color, icon: c.icon, master };
}
const catsTs = `/* AUTOGERADO por scripts/fetch-vcml.mjs — não edite à mão.
 * Fonte: Open GTA 6 Map (fbritoferreira) + GTADB, via API do VCML Maps — CC BY 4.0.
 * Revisão: ${doc.revision} */
import type { MasterId } from '../types';

export interface VcmlCat {
  name: string;
  color: string;
  /** emoji usado como ícone do marcador */
  icon: string;
  master: MasterId;
}

export const VCML_CATS: Record<string, VcmlCat> = ${JSON.stringify(cats, null, 2)};
`;
writeFileSync('src/data/vcmlcats.ts', catsTs);
console.log(`✔ src/data/vcmlcats.ts (${Object.keys(cats).length} categorias)`);

// ── marcadores → unidades de jogo ───────────────────────────────────────────
const markers = [];
for (const m of doc.markers) {
  const name = m.name || m.originalName;
  if (!name || typeof m.x !== 'number' || typeof m.y !== 'number') continue;
  const cat = cats[m.category];
  if (!cat) continue; // categoria fora do nosso mapa
  const district = m.area || regionName.get(m.region) || '';
  const out = {
    id: m.id,
    master: cat.master,
    sub: m.category,
    cat: m.category,
    name,
    district,
    x: toGameX(m.x),
    y: toGameY(m.y),
  };
  if (m.description) out.desc = String(m.description);
  markers.push(out);
}
console.log(`✔ ${markers.length} marcadores convertidos`);

// ── migração de IDs antigos (progresso no localStorage) ─────────────────────
let mig = {};
const oldPath = 'public/data/markers.json';
if (existsSync(oldPath)) {
  const oldDoc = JSON.parse(readFileSync(oldPath, 'utf8'));
  const oldList = Array.isArray(oldDoc.markers) ? oldDoc.markers : [];
  // preserva migrações de execuções anteriores
  if (oldDoc.mig && typeof oldDoc.mig === 'object') mig = { ...oldDoc.mig };

  const byName = new Map();
  for (const t of markers) {
    const k = norm(t.name);
    if (!k) continue;
    if (!byName.has(k)) byName.set(k, []);
    byName.get(k).push(t);
  }

  let matched = 0;
  for (const o of oldList) {
    if (String(o.id).startsWith('og6:')) continue; // já é do novo formato
    const cands = byName.get(norm(o.name));
    if (!cands || cands.length === 0) continue;
    let best = null;
    let bestD = Infinity;
    for (const t of cands) {
      const d = Math.hypot(t.x - o.x, t.y - o.y);
      if (d < bestD) { bestD = d; best = t; }
    }
    if (best && bestD <= 300) {
      mig[o.id] = best.id;
      matched += 1;
    }
  }
  console.log(`✔ migração: ${matched} IDs antigos casados (${Object.keys(mig).length} no total)`);
}

// ── escreve markers.json ────────────────────────────────────────────────────
const outDoc = {
  generatedAt: new Date().toISOString(),
  source: 'Open GTA 6 Map (fbritoferreira) + GTADB, via VCML Maps — CC BY 4.0',
  revision: doc.revision,
  markers,
  mig,
};
writeFileSync(oldPath, JSON.stringify(outDoc));
const kb = Math.round(JSON.stringify(outDoc).length / 1024);
console.log(`✔ ${oldPath} — ${markers.length} marcadores, ${kb} KB`);

// ── reaponta códigos oficiais para os novos IDs ─────────────────────────────
const codesPath = 'public/data/codes.json';
if (existsSync(codesPath) && Object.keys(mig).length) {
  const codes = JSON.parse(readFileSync(codesPath, 'utf8'));
  let changed = 0;
  for (const e of codes.entries || []) {
    if (e.markerId && mig[e.markerId]) { e.markerId = mig[e.markerId]; changed += 1; }
  }
  if (changed) {
    writeFileSync(codesPath, JSON.stringify(codes, null, 2));
    console.log(`✔ codes.json — ${changed} marcador(es) reapontado(s)`);
  }
}

const byMaster = {};
for (const m of markers) byMaster[m.master] = (byMaster[m.master] || 0) + 1;
console.log('  por categoria principal:', byMaster);
