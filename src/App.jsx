import { useState, useRef, useCallback } from 'react';
import { RULES_CONTEXT } from './data/rules.js';
import { FACTIONS, fetchFactionData, extractUnits, formatUnitsForAI } from './data/owb.js';
import UnitSearch from './components/UnitSearch.jsx';
import Answer from './components/Answer.jsx';
import ImageUpload from './components/ImageUpload.jsx';

const MODEL = 'claude-sonnet-4-20250514';

export default function App() {
  const [question, setQuestion] = useState('');
  const [imageBase64, setImageBase64] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Faction & unit selection
  const [selectedFaction, setSelectedFaction] = useState('');
  const [factionData, setFactionData] = useState(null);
  const [factionLoading, setFactionLoading] = useState(false);
  const [selectedUnits, setSelectedUnits] = useState([]);

  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  // Load faction data when selected
  const handleFactionChange = useCallback(async (factionId) => {
    setSelectedFaction(factionId);
    setFactionData(null);
    setSelectedUnits([]);
    if (!factionId) return;
    setFactionLoading(true);
    try {
      const data = await fetchFactionData(factionId);
      setFactionData(data);
    } catch (e) {
      setError(`Impossible de charger la faction: ${e.message}`);
    } finally {
      setFactionLoading(false);
    }
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!question.trim() && !imageBase64 && !selectedUnits.length) return;
    if (!apiKey) {
      setError('Clé API manquante. Ajoutez VITE_ANTHROPIC_API_KEY dans votre fichier .env');
      return;
    }
    setLoading(true);
    setError('');
    setAnswer('');

    try {
      // Build unit context if units are selected
      let unitContext = '';
      if (selectedUnits.length && factionData) {
        const factionName = FACTIONS.find(f => f.id === selectedFaction)?.name ?? selectedFaction;
        unitContext = formatUnitsForAI(selectedUnits, factionName);
      }

      const systemPrompt = RULES_CONTEXT + unitContext +
        '\n\nRéponds en français, de façon précise et structurée. Cite les pages des règles concernées. Si plusieurs règles sont impliquées, liste-les. Sois l\'arbitre impartial et bienveillant d\'une partie.';

      const userContent = [];
      if (imageBase64) {
        userContent.push({
          type: 'image',
          source: { type: 'base64', media_type: 'image/jpeg', data: imageBase64 },
        });
      }
      userContent.push({
        type: 'text',
        text: question || 'Analyse cette situation de jeu et explique les règles applicables.',
      });

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 1500,
          system: systemPrompt,
          messages: [{ role: 'user', content: userContent }],
        }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      setAnswer(data.content.map(b => b.text ?? '').join('\n'));
    } catch (e) {
      setError('Erreur: ' + e.message);
    } finally {
      setLoading(false);
    }
  }, [question, imageBase64, selectedUnits, factionData, selectedFaction, apiKey]);

  const reset = () => {
    setQuestion('');
    setImageBase64(null);
    setImagePreview(null);
    setAnswer('');
    setError('');
  };

  const canSubmit = (question.trim() || imageBase64) && !loading;

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <div className="logo-hex">⚔</div>
            <div>
              <h1 className="logo-title">Arbitre du Vieux Monde</h1>
              <p className="logo-sub">Warhammer: The Old World · Errata 1.5.1</p>
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="grid">

          {/* LEFT COLUMN */}
          <div className="col-left">

            {/* Faction selector */}
            <section className="card">
              <h2 className="card-title">
                <span className="card-icon">🛡</span>
                Faction & Figurines
              </h2>
              <p className="card-hint">Sélectionnez une faction pour accéder aux fiches de stats (données Old World Builder)</p>

              <select
                className="select"
                value={selectedFaction}
                onChange={e => handleFactionChange(e.target.value)}
              >
                <option value="">— Choisir une faction —</option>
                {FACTIONS.map(f => (
                  <option key={f.id} value={f.id}>{f.flag} {f.name}</option>
                ))}
              </select>

              {factionLoading && (
                <div className="loading-row">
                  <div className="spinner" />
                  <span>Chargement des données…</span>
                </div>
              )}

              {factionData && !factionLoading && (
                <UnitSearch
                  factionData={factionData}
                  selectedUnits={selectedUnits}
                  onSelectionChange={setSelectedUnits}
                />
              )}

              {selectedUnits.length > 0 && (
                <div className="selected-units">
                  <p className="selected-label">Unités sélectionnées ({selectedUnits.length})</p>
                  <div className="unit-tags">
                    {selectedUnits.map(u => (
                      <span key={u.id ?? u.name} className="unit-tag">
                        {u.name}
                        <button
                          className="tag-remove"
                          onClick={() => setSelectedUnits(prev => prev.filter(x => (x.id ?? x.name) !== (u.id ?? u.name)))}
                        >×</button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Image upload */}
            <section className="card">
              <h2 className="card-title">
                <span className="card-icon">📷</span>
                Photo de la situation
                <span className="card-optional">optionnel</span>
              </h2>
              <ImageUpload
                preview={imagePreview}
                onImage={(b64, preview) => { setImageBase64(b64); setImagePreview(preview); }}
                onRemove={() => { setImageBase64(null); setImagePreview(null); }}
              />
            </section>
          </div>

          {/* RIGHT COLUMN */}
          <div className="col-right">

            {/* Question */}
            <section className="card">
              <h2 className="card-title">
                <span className="card-icon">📜</span>
                Question à l'Arbitre
              </h2>
              <textarea
                className="textarea"
                value={question}
                onChange={e => setQuestion(e.target.value)}
                placeholder="Ex: Mon unité de hallebardiers charge sur le flanc une cavalerie. Quels sont les bonus ? Les attaques de soutien sont-elles possibles ?"
                rows={6}
                onKeyDown={e => { if (e.ctrlKey && e.key === 'Enter') handleSubmit(); }}
              />
              <p className="hint">Ctrl+Entrée pour envoyer</p>
            </section>

            {/* Actions */}
            <div className="actions">
              <button
                className={`btn-primary ${loading ? 'loading' : ''}`}
                onClick={handleSubmit}
                disabled={!canSubmit}
              >
                {loading ? (
                  <><div className="spinner" /> Consultation des règles…</>
                ) : (
                  <>⚔ Consulter l'Arbitre</>
                )}
              </button>
              {(answer || error || imagePreview || question) && (
                <button className="btn-secondary" onClick={reset}>Réinitialiser</button>
              )}
            </div>

            {/* Error */}
            {error && <div className="error-box">{error}</div>}

            {/* Answer */}
            {answer && <Answer text={answer} />}

            {/* Setup hint */}
            {!apiKey && (
              <div className="setup-box">
                <h3>⚙️ Configuration requise</h3>
                <p>Créez un fichier <code>.env</code> à la racine du projet avec :</p>
                <pre>VITE_ANTHROPIC_API_KEY=sk-ant-…</pre>
                <p>Obtenez votre clé sur <a href="https://console.anthropic.com" target="_blank" rel="noreferrer">console.anthropic.com</a></p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="footer">
        Basé sur le Livre de Règles WToW · Errata & FAQ v1.5.1 · Données figurines: Old World Builder (CC BY 4.0) · Non affilié à Games Workshop
      </footer>

      <style>{`
        .app { min-height: 100vh; display: flex; flex-direction: column; }

        .header {
          border-bottom: 1px solid var(--border);
          background: rgba(0,0,0,0.7);
          backdrop-filter: blur(12px);
          position: sticky; top: 0; z-index: 10;
          padding: 16px 24px;
        }
        .header-inner { max-width: 1100px; margin: 0 auto; }
        .logo { display: flex; align-items: center; gap: 14px; }
        .logo-hex {
          width: 44px; height: 44px; flex-shrink: 0;
          background: linear-gradient(135deg, #8b1a1a, #c0392b);
          clip-path: polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%);
          display: flex; align-items: center; justify-content: center;
          font-size: 20px;
        }
        .logo-title {
          font-family: 'Cinzel', Georgia, serif;
          font-size: 20px; font-weight: 700;
          background: linear-gradient(90deg, #c9a84c, #e8c96a, #c9a84c);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          letter-spacing: 0.05em;
        }
        .logo-sub { font-size: 11px; color: var(--text-dim); letter-spacing: 0.15em; text-transform: uppercase; margin-top: 2px; }

        .main { flex: 1; padding: 28px 20px; max-width: 1100px; margin: 0 auto; width: 100%; }

        .grid { display: grid; grid-template-columns: 1fr 1.4fr; gap: 24px; }
        @media (max-width: 768px) { .grid { grid-template-columns: 1fr; } }

        .col-left, .col-right { display: flex; flex-direction: column; gap: 20px; }

        .card {
          background: rgba(255,255,255,0.025);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 20px;
          display: flex; flex-direction: column; gap: 12px;
        }
        .card-title {
          font-family: 'Cinzel', Georgia, serif;
          font-size: 13px; font-weight: 600;
          color: var(--gold); letter-spacing: 0.08em; text-transform: uppercase;
          display: flex; align-items: center; gap: 8px;
        }
        .card-icon { font-size: 16px; }
        .card-hint { font-size: 13px; color: var(--text-dim); line-height: 1.4; }
        .card-optional {
          margin-left: auto; font-size: 10px; color: var(--text-muted);
          background: rgba(255,255,255,0.05); padding: 2px 8px; border-radius: 10px;
          text-transform: uppercase; letter-spacing: 0.1em; font-family: sans-serif;
        }

        .select {
          width: 100%; padding: 10px 14px;
          background: rgba(0,0,0,0.4); border: 1px solid var(--border);
          border-radius: 6px; color: var(--text); cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M0 0l6 8 6-8z' fill='%23c9a84c'/%3E%3C/svg%3E");
          background-repeat: no-repeat; background-position: right 14px center;
          padding-right: 36px;
        }
        .select:focus { outline: none; border-color: var(--border-bright); }
        .select option { background: #111116; }

        .loading-row {
          display: flex; align-items: center; gap: 10px;
          font-size: 13px; color: var(--text-dim);
          animation: pulse 1.5s ease-in-out infinite;
        }

        .selected-units { border-top: 1px solid var(--border); padding-top: 12px; }
        .selected-label { font-size: 12px; color: var(--text-dim); margin-bottom: 8px; }
        .unit-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .unit-tag {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(139,26,26,0.25); border: 1px solid rgba(139,26,26,0.4);
          color: #e8a888; font-size: 12px; padding: 3px 8px; border-radius: 12px;
        }
        .tag-remove {
          background: none; border: none; color: #e8a888; cursor: pointer;
          padding: 0; font-size: 14px; line-height: 1; opacity: 0.7;
        }
        .tag-remove:hover { opacity: 1; }

        .textarea {
          width: 100%; resize: vertical;
          background: rgba(0,0,0,0.3); border: 1px solid var(--border);
          border-radius: 6px; color: var(--text); padding: 12px 14px;
          line-height: 1.6; transition: border-color 0.2s;
        }
        .textarea:focus { outline: none; border-color: var(--border-bright); }
        .textarea::placeholder { color: var(--text-muted); }
        .hint { font-size: 11px; color: var(--text-muted); text-align: right; }

        .actions { display: flex; gap: 12px; }
        .btn-primary {
          flex: 1; padding: 13px 20px;
          background: linear-gradient(135deg, #8b1a1a, #a0281a);
          border: 1px solid rgba(200,80,40,0.4); border-radius: 7px;
          color: var(--gold-light); font-family: 'Cinzel', Georgia, serif;
          font-size: 13px; letter-spacing: 0.1em; font-weight: 600;
          cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px;
          transition: all 0.2s;
        }
        .btn-primary:hover:not(:disabled) { background: linear-gradient(135deg, #a01f1f, #be3020); }
        .btn-primary:disabled { opacity: 0.45; cursor: not-allowed; }
        .btn-primary.loading { background: rgba(60,40,20,0.5); }

        .btn-secondary {
          padding: 13px 16px;
          background: transparent; border: 1px solid rgba(255,255,255,0.1);
          border-radius: 7px; color: var(--text-dim); cursor: pointer; font-size: 13px;
          transition: all 0.2s;
        }
        .btn-secondary:hover { border-color: var(--border); color: var(--text); }

        .spinner {
          width: 15px; height: 15px;
          border: 2px solid rgba(200,160,60,0.3);
          border-top-color: var(--gold); border-radius: 50%;
          animation: spin 0.8s linear infinite; flex-shrink: 0;
        }

        .error-box {
          background: rgba(139,0,0,0.15); border: 1px solid rgba(200,0,0,0.3);
          border-radius: 8px; padding: 14px 16px; color: #e88888;
          font-size: 14px; animation: fadeIn 0.3s ease;
        }

        .setup-box {
          background: rgba(180,140,0,0.08); border: 1px solid var(--border);
          border-radius: 8px; padding: 18px 20px; animation: fadeIn 0.3s ease;
        }
        .setup-box h3 { color: var(--gold); margin-bottom: 10px; font-size: 15px; }
        .setup-box p { font-size: 14px; color: var(--text-dim); margin-bottom: 8px; }
        .setup-box pre {
          background: rgba(0,0,0,0.4); border: 1px solid var(--border);
          padding: 10px 14px; border-radius: 5px; font-size: 13px;
          color: var(--gold-light); overflow-x: auto; margin: 8px 0;
        }
        .setup-box code { background: rgba(0,0,0,0.4); padding: 1px 5px; border-radius: 3px; font-size: 13px; color: var(--gold-light); }
        .setup-box a { color: var(--gold); }

        .footer {
          text-align: center; padding: 20px;
          font-size: 11px; color: var(--text-muted);
          border-top: 1px solid rgba(255,255,255,0.04);
          letter-spacing: 0.05em;
        }
      `}</style>
    </div>
  );
}
