export default function Answer({ text }) {
  // Simple markdown-like rendering: **bold**, bullet points, page references
  const render = (raw) => {
    return raw
      .split('\n')
      .map((line, i) => {
        // Page reference highlight
        line = line.replace(/(Page?\s*\d+)/gi, '<span class="page-ref">$1</span>');
        // Bold
        line = line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        // Bullet
        if (line.match(/^[-•*]\s/)) {
          return `<div class="ans-bullet" key="${i}">▸ ${line.replace(/^[-•*]\s/, '')}</div>`;
        }
        // Heading-like (line ending with :)
        if (line.match(/^#{1,3}\s/)) {
          return `<div class="ans-heading" key="${i}">${line.replace(/^#{1,3}\s/, '')}</div>`;
        }
        if (!line.trim()) return `<div class="ans-spacer" key="${i}"></div>`;
        return `<div class="ans-line" key="${i}">${line}</div>`;
      })
      .join('');
  };

  return (
    <div className="answer-box">
      <div className="answer-header">
        <span className="answer-scroll">📜</span>
        <span className="answer-title">Décision de l'Arbitre</span>
      </div>
      <div
        className="answer-body"
        dangerouslySetInnerHTML={{ __html: render(text) }}
      />
      <style>{`
        .answer-box {
          border: 1px solid var(--border);
          border-radius: 10px; overflow: hidden;
          animation: fadeIn 0.4s ease;
          background: rgba(255,255,255,0.02);
        }
        .answer-header {
          display: flex; align-items: center; gap: 10px;
          padding: 12px 18px;
          background: linear-gradient(90deg, rgba(139,26,26,0.25), transparent);
          border-bottom: 1px solid var(--border);
        }
        .answer-scroll { font-size: 16px; }
        .answer-title {
          font-family: 'Cinzel', Georgia, serif;
          font-size: 12px; letter-spacing: 0.15em;
          text-transform: uppercase; color: var(--gold);
        }
        .answer-body {
          padding: 20px 22px;
          font-size: 15px; line-height: 1.75; color: #d8ccb4;
        }
        .ans-bullet {
          padding: 2px 0 2px 16px; position: relative;
          color: var(--text);
        }
        .ans-bullet::before {
          content: ''; position: absolute; left: 0; top: 11px;
          width: 6px; height: 1px; background: var(--gold-dim);
        }
        .ans-heading {
          font-family: 'Cinzel', Georgia, serif;
          color: var(--gold); font-size: 13px;
          margin-top: 12px; margin-bottom: 4px;
          letter-spacing: 0.05em;
        }
        .ans-spacer { height: 8px; }
        .ans-line { }
        .page-ref {
          color: var(--gold-dim); font-size: 13px;
          background: rgba(201,168,76,0.08);
          padding: 0 4px; border-radius: 3px;
        }
        .answer-body strong { color: var(--text); font-weight: 600; }
      `}</style>
    </div>
  );
}
