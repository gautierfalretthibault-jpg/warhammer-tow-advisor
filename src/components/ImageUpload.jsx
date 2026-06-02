import { useRef, useCallback } from 'react';

export default function ImageUpload({ preview, onImage, onRemove }) {
  const fileRef = useRef();
  const cameraRef = useRef();

  const processFile = useCallback((file) => {
    if (!file?.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    const reader = new FileReader();
    reader.onload = e => onImage(e.target.result.split(',')[1], url);
    reader.readAsDataURL(file);
  }, [onImage]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    processFile(e.dataTransfer.files[0]);
  }, [processFile]);

  if (preview) {
    return (
      <div className="img-preview-wrap">
        <img src={preview} alt="Situation de jeu" className="img-preview" />
        <button className="img-remove" onClick={onRemove}>✕ Supprimer</button>
      </div>
    );
  }

  return (
    <div
      className="drop-zone"
      onDrop={handleDrop}
      onDragOver={e => e.preventDefault()}
      onClick={() => fileRef.current?.click()}
    >
      <div className="drop-icon">📷</div>
      <p className="drop-text">Glissez une photo ou cliquez pour en choisir une</p>
      <p className="drop-hint">Tableau de jeu, figurines, situation de règle…</p>
      <button
        className="btn-camera"
        onClick={e => { e.stopPropagation(); cameraRef.current?.click(); }}
      >
        📱 Appareil photo
      </button>
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={e => processFile(e.target.files[0])} />
      <input ref={cameraRef} type="file" accept="image/*" capture="environment" hidden onChange={e => processFile(e.target.files[0])} />
    </div>
  );
}

const styles = `
  .drop-zone {
    border: 2px dashed var(--border); border-radius: 8px;
    padding: 28px 16px; text-align: center; cursor: pointer;
    transition: all 0.2s; background: rgba(255,255,255,0.015);
    display: flex; flex-direction: column; align-items: center; gap: 8px;
  }
  .drop-zone:hover { border-color: var(--border-bright); background: rgba(180,140,0,0.04); }
  .drop-icon { font-size: 30px; opacity: 0.5; }
  .drop-text { font-size: 14px; color: var(--text-dim); }
  .drop-hint { font-size: 12px; color: var(--text-muted); }
  .btn-camera {
    background: rgba(139,26,26,0.25); border: 1px solid rgba(139,26,26,0.4);
    color: #e8a888; padding: 7px 14px; border-radius: 5px;
    cursor: pointer; font-size: 12px; margin-top: 4px;
    font-family: 'Crimson Text', Georgia, serif;
  }
  .img-preview-wrap { position: relative; }
  .img-preview {
    width: 100%; max-height: 220px; object-fit: contain;
    border-radius: 7px; border: 1px solid var(--border);
    background: #0a0a0c; display: block;
  }
  .img-remove {
    position: absolute; top: 8px; right: 8px;
    background: rgba(0,0,0,0.8); border: 1px solid rgba(255,255,255,0.15);
    color: var(--text); border-radius: 4px; padding: 4px 10px;
    cursor: pointer; font-size: 12px;
    font-family: 'Crimson Text', Georgia, serif;
  }
`;

// Inject styles once
if (typeof document !== 'undefined' && !document.getElementById('img-upload-styles')) {
  const el = document.createElement('style');
  el.id = 'img-upload-styles';
  el.textContent = styles;
  document.head.appendChild(el);
}
