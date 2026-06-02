// Fetches army data from Old World Builder's open source GitHub repository
// License: Creative Commons Attribution 4.0 International
// Source: https://github.com/nthiebes/old-world-builder

const BASE_URL = 'https://raw.githubusercontent.com/nthiebes/old-world-builder/main/public/games/the-old-world';

export const FACTIONS = [
  { id: 'empire-of-man',          name: 'Empire de Homme',          flag: '⚜️' },
  { id: 'dwarfen-mountain-holds', name: 'Royaumes Nains',            flag: '⛏️' },
  { id: 'warriors-of-chaos',      name: 'Guerriers du Chaos',        flag: '🔱' },
  { id: 'orcs-and-goblins',       name: 'Orques & Gobelins',         flag: '🐗' },
  { id: 'undead-legions',         name: 'Légions des Morts-Vivants', flag: '💀' },
  { id: 'high-elves',             name: 'Hauts Elfes',               flag: '🌟' },
  { id: 'dark-elves',             name: 'Elfes Noirs',               flag: '🗡️' },
  { id: 'wood-elves',             name: 'Elfes Sylvains',            flag: '🌿' },
  { id: 'skaven',                 name: 'Skavens',                   flag: '🐀' },
  { id: 'beastmen',               name: 'Hommes-bêtes',              flag: '🐂' },
  { id: 'daemons-of-chaos',       name: 'Démons du Chaos',           flag: '😈' },
  { id: 'grand-cathay',           name: 'Grand Cathay',              flag: '🐉' },
  { id: 'ogre-kingdoms',          name: 'Royaumes Ogres',            flag: '👹' },
  { id: 'tomb-kings',             name: 'Rois des Tombes',           flag: '🏺' },
  { id: 'lizardmen',              name: 'Hommes-lézards',            flag: '🦎' },
  { id: 'vampire-counts',         name: 'Comtes Vampires',           flag: '🧛' },
  { id: 'bretonnia',              name: 'Bretonnie',                 flag: '⚔️' },
  { id: 'chaos-dwarfs',           name: 'Nains du Chaos',            flag: '🔥' },
];

const cache = {};

export async function fetchFactionData(factionId) {
  if (cache[factionId]) return cache[factionId];
  const url = `${BASE_URL}/${factionId}.json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Faction introuvable: ${factionId}`);
  const data = await res.json();
  cache[factionId] = data;
  return data;
}

// Extract all units from faction JSON and format their stats for display + AI context
export function extractUnits(factionData) {
  const units = [];
  const lists = factionData?.units ?? factionData?.armyList ?? [];
  
  const processUnit = (unit) => {
    if (!unit?.name) return;
    const profiles = unit.profiles ?? unit.stats ?? [];
    units.push({
      id: unit.id,
      name: unit.name,
      category: unit.category ?? unit.type ?? '',
      profiles,
      specialRules: unit.specialRules ?? [],
      equipment: unit.equipment ?? [],
      options: unit.options ?? [],
      points: unit.points ?? null,
    });
  };

  if (Array.isArray(lists)) {
    lists.forEach(processUnit);
  } else {
    Object.values(lists).forEach(cat => {
      if (Array.isArray(cat)) cat.forEach(processUnit);
    });
  }
  return units;
}

// Format units as a compact text block for the AI context
export function formatUnitsForAI(units, factionName) {
  if (!units.length) return '';
  let text = `\n\nFICHES DE STATS — ${factionName.toUpperCase()} (source: Old World Builder):\n`;
  text += 'Format: Nom | M CC CT F E PV I A Cd | Règles spéciales\n\n';
  
  units.forEach(u => {
    const p = u.profiles?.[0];
    if (!p) return;
    const stats = [
      p.movement ?? p.m ?? '?',
      p.weaponSkill ?? p.cc ?? '?',
      p.ballisticSkill ?? p.ct ?? '?',
      p.strength ?? p.f ?? '?',
      p.toughness ?? p.e ?? '?',
      p.wounds ?? p.pv ?? '?',
      p.initiative ?? p.i ?? '?',
      p.attacks ?? p.a ?? '?',
      p.leadership ?? p.cd ?? '?',
    ].join('/');
    const rules = (u.specialRules ?? []).map(r => r.name ?? r).join(', ');
    const pts = u.points ? ` [${u.points} pts]` : '';
    text += `• ${u.name}${pts}: ${stats}${rules ? ' | ' + rules : ''}\n`;
  });
  return text;
}
