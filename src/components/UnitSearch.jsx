import { useState, useMemo } from 'react';
import { extractUnits } from '../data/owb.js';

export default function UnitSearch({ factionData, selectedUnits, onSelectionChange }) {
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(null);

  const units = useMemo(() => extractUnits(factionData), [factionData]);

  const filtered = useMemo(() => {
    if (!search.trim()) return units;
    const q = search.toLowerCase();
    return units.filter(u =>
      u.name?.toLowerCase().includes(q) ||
      u.category?.toLowerCase().includes(q) ||
      u.specialRules?.some(r => (r.name ?? r)?.toLowerCase().includes(q))
    );
  }, [units, search]);

  const toggleUnit = (unit) => {
    const key = unit.id ?? unit.name;
    const already = selectedUnits.some(u => (u.id ?? u.name) === key);
    if (already) {
      onSelectionChange(selectedUnits.filter(u => (u.id ?? u.name) !== key));
    } else {
      onSelectionChange([...selectedUnits, unit]);
    }
  };

  const isSelected = (unit) => selectedUnits.some(u => (u.id ?? u.name) === (unit.id ?? unit.name));

  const STAT_LABELS = ['M', 'CC', 'CT', 'F', 'E', 'PV', 'I', 'A', 'Cd'];

  const getStats = (profile) => {
    if (!profile) return [];
    return [
      profile.movement ?? profile.m,
      profile.weaponSkill ?? profile.cc,
      profile.ballisticSkill ?? profile.ct,
      profile.strength ?? profile.f,
      profile.toughness ?? profile.e,
      profile.wounds ?? profile.pv,
      profile.initiative ?? profile.i,
      profile.attacks ?? profile.a,
      profile.leadership ?? profile.cd,
    ];
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <input
        type="text"
        className="search-input"
        placeholder={`Rechercher parmi ${units.length} unités…`}
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="unit-list">
        {filtered.slice(0, 40).map(unit => {
          const key = unit.id ?? unit.name;
          const selected = isSelected(unit);
          const open = expanded === key;
          const profile = unit.profiles?.[0];
          const stats = getStats(profile);

          return (
            <div
              key={key}
              className={`unit-row ${selected ? 'selected' : ''}`}
            >
              <div className="unit-header" onClick={() => toggleUnit(unit)}>
                <div className="unit-check">{selected ? '✓' : ''}</div>
                <div className="unit-info">
                  <span className="unit-name">{unit.name}</span>
                  {unit.category && <span className="unit-cat">{unit.category}</span>}
                  {unit.points && <span className="unit-pts">{unit.points} pts</span>}
                </div>
                <button
                  className="unit-expand"
                  onClick={e => { e.stopPropagation(); setExpanded(open ? null : key); }}
                  title="Voir les stats"
                >
                  {open ? '▲' : '▼'}
                </button>
              </div>

              {open && (
                <div className="unit-details">
                  {profile && (
                    <table className="stat-table">
                      <thead>
                        <tr>{STAT_LABELS.map(l => <th key={l}>{l}</th>)}</tr>
                      </thead>
                      <tbody>
                        <tr>{stats.map((s, i) => <td key={i}>{s ?? '—'}</td>)}</tr>
                      </tbody>
                    </table>
                  )}
                  {unit.specialRules?.length > 0 && (
                    <div className="unit-rules">
                      <strong>Règles:</strong>{' '}
                      {unit.specialRules.map(r => r.name ?? r).join(', ')}
                    </div>
                  )}
                  {unit.equipment?.length > 0 && (
                    <div className="unit-rules">
                      <strong>Équipement:</strong>{' '}
                      {unit.equipment.map(e => e.name ?? e).join(', ')}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center', padding: '16px' }}>
            Aucune unité trouvée
          </p>
        )}
        {filtered.length > 40 && (
          <p style={{ fontSize: '12px', color: 'var(--text-dim)', textAlign: 'center', padding: '8px' }}>
            {filtered.length - 40} unités supplémentaires — affinez la recherche
          </p>
        )}
      </div>

      <style>{`
        .search-input {
          width: 100%; padding: 9px 13px;
          background: rgba(0,0,0,0.35); border: 1px solid var(--border);
          border-radius: 6px; color: var(--text);
          transition: border-color 0.2s;
        }
        .search-input:focus { outline: none; border-color: var(--border-bright); }
        .search-input::placeholder { color: var(--text-muted); }

        .unit-list {
          max-height: 320px; overflow-y: auto;
          display: flex; flex-direction: column; gap: 4px;
          padding-right: 2px;
        }

        .unit-row {
          border: 1px solid var(--border); border-radius: 6px;
          overflow: hidden; transition: border-color 0.15s;
        }
        .unit-row:hover { border-color: rgba(180,140,0,0.35); }
        .unit-row.selected { border-color: rgba(139,26,26,0.6); background: rgba(139,26,26,0.08); }

        .unit-header {
          display: flex; align-items: center; gap: 10px;
          padding: 8px 10px; cursor: pointer; user-select: none;
        }

        .unit-check {
          width: 18px; height: 18px; flex-shrink: 0;
          border: 1px solid var(--gold-dim); border-radius: 3px;
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; color: var(--gold); font-weight: bold;
          background: rgba(201,168,76,0.1);
        }

        .unit-info { flex: 1; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; min-width: 0; }
        .unit-name { font-size: 14px; color: var(--text); }
        .unit-cat { font-size: 11px; color: var(--text-dim); background: rgba(255,255,255,0.05); padding: 1px 6px; border-radius: 8px; }
        .unit-pts { font-size: 11px; color: var(--gold-dim); margin-left: auto; }

        .unit-expand {
          background: none; border: none; color: var(--text-dim);
          cursor: pointer; font-size: 10px; padding: 2px 6px;
          flex-shrink: 0;
        }
        .unit-expand:hover { color: var(--gold); }

        .unit-details {
          border-top: 1px solid var(--border);
          padding: 10px 12px;
          display: flex; flex-direction: column; gap: 8px;
          animation: fadeIn 0.2s ease;
        }

        .stat-table { width: 100%; border-collapse: collapse; font-size: 13px; }
        .stat-table th {
          color: var(--gold-dim); font-weight: 600; font-size: 11px;
          text-align: center; padding: 3px 4px; border-bottom: 1px solid var(--border);
          font-family: 'Cinzel', Georgia, serif;
        }
        .stat-table td {
          text-align: center; padding: 4px; color: var(--text);
          font-size: 14px;
        }

        .unit-rules { font-size: 12px; color: var(--text-dim); line-height: 1.4; }
        .unit-rules strong { color: var(--text-dim); }
      `}</style>
    </div>
  );
}
