/* AUTOGERADO por scripts/fetch-vcml.mjs — não edite à mão.
 * Fonte: Open GTA 6 Map (fbritoferreira) + GTADB, via API do VCML Maps — CC BY 4.0.
 * Revisão: a1eda8d82b21-gtadb-v1 */
import type { MasterId } from '../types';

export interface VcmlCat {
  name: string;
  color: string;
  /** emoji usado como ícone do marcador */
  icon: string;
  master: MasterId;
}

export const VCML_CATS: Record<string, VcmlCat> = {
  "flamingo": {
    "name": "Flamingos",
    "color": "#ff6fae",
    "icon": "🦩",
    "master": "colecionaveis"
  },
  "card": {
    "name": "Cartas colecionáveis",
    "color": "#ffd166",
    "icon": "🃏",
    "master": "colecionaveis"
  },
  "waink": {
    "name": "Escaneamentos WAiNK",
    "color": "#7ae582",
    "icon": "📷",
    "master": "colecionaveis"
  },
  "magazine": {
    "name": "Revistas, livros e quadrinhos",
    "color": "#c77dff",
    "icon": "📚",
    "master": "colecionaveis"
  },
  "meditation": {
    "name": "Locais de meditação",
    "color": "#4cc9f0",
    "icon": "🧘",
    "master": "atividades"
  },
  "playlist": {
    "name": "Seleções musicais",
    "color": "#e76f51",
    "icon": "🎵",
    "master": "colecionaveis"
  },
  "hoop": {
    "name": "Cestas de basquete",
    "color": "#fb8500",
    "icon": "🏀",
    "master": "atividades"
  },
  "stunt": {
    "name": "Saltos e acrobacias",
    "color": "#ef476f",
    "icon": "🏍",
    "master": "atividades"
  },
  "race": {
    "name": "Corridas",
    "color": "#06d6a0",
    "icon": "🏁",
    "master": "atividades"
  },
  "drone": {
    "name": "Provas de drone",
    "color": "#90e0ef",
    "icon": "🛸",
    "master": "atividades"
  },
  "range": {
    "name": "Estandes de tiro",
    "color": "#adb5bd",
    "icon": "🔫",
    "master": "atividades"
  },
  "arcade": {
    "name": "Jogos, sinuca e minigolfe",
    "color": "#b8c0ff",
    "icon": "🕹",
    "master": "atividades"
  },
  "gang": {
    "name": "Operações de gangues",
    "color": "#d62828",
    "icon": "💀",
    "master": "dinheiro"
  },
  "bank": {
    "name": "Bancos e cofres-fortes",
    "color": "#e9c46a",
    "icon": "🏦",
    "master": "dinheiro"
  },
  "smash": {
    "name": "Roubos rápidos",
    "color": "#f77f00",
    "icon": "💎",
    "master": "dinheiro"
  },
  "store": {
    "name": "Lojas para assaltar",
    "color": "#8ecae6",
    "icon": "🏪",
    "master": "dinheiro"
  },
  "fence": {
    "name": "Receptadores e pintura",
    "color": "#9a8c98",
    "icon": "🔧",
    "master": "dinheiro"
  },
  "other": {
    "name": "Outros pontos de exploração",
    "color": "#ffffff",
    "icon": "📍",
    "master": "exploracao"
  },
  "package": {
    "name": "Pacotes escondidos",
    "color": "#ffb703",
    "icon": "📦",
    "master": "colecionaveis"
  },
  "meteorite": {
    "name": "Meteoritos",
    "color": "#b5179e",
    "icon": "☄️",
    "master": "colecionaveis"
  },
  "treasure": {
    "name": "Tesouros",
    "color": "#e0a100",
    "icon": "💰",
    "master": "colecionaveis"
  },
  "bottle": {
    "name": "Mensagens em garrafas",
    "color": "#48cae4",
    "icon": "🍾",
    "master": "colecionaveis"
  },
  "bookswap": {
    "name": "Trocas de livros",
    "color": "#9d4edd",
    "icon": "📖",
    "master": "colecionaveis"
  },
  "mural": {
    "name": "Murais 1010",
    "color": "#ff5d8f",
    "icon": "🎨",
    "master": "colecionaveis"
  },
  "streetart": {
    "name": "Arte urbana de Ahol",
    "color": "#06d6a0",
    "icon": "🖌️",
    "master": "colecionaveis"
  },
  "vehicle": {
    "name": "Veículos",
    "color": "#f72585",
    "icon": "🚗",
    "master": "colecionaveis"
  },
  "bridge": {
    "name": "Voos sob pontes",
    "color": "#4361ee",
    "icon": "🌉",
    "master": "atividades"
  },
  "knife": {
    "name": "Voos de faca",
    "color": "#4895ef",
    "icon": "🔪",
    "master": "atividades"
  },
  "basejump": {
    "name": "Saltos de paraquedas",
    "color": "#3a86ff",
    "icon": "🪂",
    "master": "atividades"
  },
  "fishing": {
    "name": "Pontos de pesca",
    "color": "#00b4d8",
    "icon": "🎣",
    "master": "atividades"
  },
  "hunting": {
    "name": "Caça",
    "color": "#6a994e",
    "icon": "🏹",
    "master": "atividades"
  },
  "event": {
    "name": "Eventos aleatórios",
    "color": "#ff006e",
    "icon": "❗",
    "master": "atividades"
  },
  "safe": {
    "name": "Cofres",
    "color": "#c9a227",
    "icon": "🔐",
    "master": "dinheiro"
  },
  "towatm": {
    "name": "Caixas eletrônicos rebocáveis",
    "color": "#2ec4b6",
    "icon": "🏧",
    "master": "dinheiro"
  },
  "payday": {
    "name": "Empréstimos",
    "color": "#bc6c25",
    "icon": "💵",
    "master": "dinheiro"
  },
  "weapon": {
    "name": "Armas e equipamentos",
    "color": "#8d99ae",
    "icon": "🧨",
    "master": "dinheiro"
  },
  "safehouse": {
    "name": "Esconderijos",
    "color": "#ffd60a",
    "icon": "🏠",
    "master": "estabelecimentos"
  },
  "shop": {
    "name": "Lojas e serviços",
    "color": "#80ed99",
    "icon": "🛍",
    "master": "estabelecimentos"
  },
  "food": {
    "name": "Comida, bares e clubes",
    "color": "#ff9f1c",
    "icon": "🍔",
    "master": "estabelecimentos"
  },
  "hotel": {
    "name": "Hotéis",
    "color": "#f15bb5",
    "icon": "🛏",
    "master": "estabelecimentos"
  },
  "transport": {
    "name": "Transportes",
    "color": "#00bbf9",
    "icon": "🚉",
    "master": "estabelecimentos"
  },
  "civic": {
    "name": "Serviços públicos",
    "color": "#577590",
    "icon": "🏛",
    "master": "estabelecimentos"
  },
  "leisure": {
    "name": "Lazer e esportes",
    "color": "#9b5de5",
    "icon": "🎡",
    "master": "estabelecimentos"
  },
  "nature": {
    "name": "Paisagens naturais",
    "color": "#52b788",
    "icon": "🌴",
    "master": "estabelecimentos"
  },
  "building": {
    "name": "Edifícios e pontos de interesse",
    "color": "#ced4da",
    "icon": "🏢",
    "master": "estabelecimentos"
  },
  "yellow-box": {
    "name": "Caixas amarelas",
    "color": "#ffd166",
    "icon": "▣",
    "master": "dinheiro"
  },
  "black-box": {
    "name": "Caixas pretas",
    "color": "#a5b4c5",
    "icon": "▧",
    "master": "dinheiro"
  },
  "watch": {
    "name": "Relógios de luxo",
    "color": "#ffb14d",
    "icon": "◷",
    "master": "dinheiro"
  },
  "secrets": {
    "name": "Segredos e referências",
    "color": "#c084fc",
    "icon": "?",
    "master": "exploracao"
  },
  "scoop": {
    "name": "Recipientes SCOOP",
    "color": "#6af0a6",
    "icon": "▤",
    "master": "colecionaveis"
  },
  "atm": {
    "name": "Caixas eletrônicos",
    "color": "#6af0a6",
    "icon": "$",
    "master": "dinheiro"
  },
  "kitty": {
    "name": "Laboratórios Kitty Litter",
    "color": "#b8e986",
    "icon": "⚗",
    "master": "exploracao"
  }
};
