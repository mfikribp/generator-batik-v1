import React from 'react';

interface BackgroundControlsProps {
  bgImage: string;
  setBgImage: (url: string) => void;
  bgOpacity: number;
  setBgOpacity: (val: number) => void;
  bgBlur: number;
  setBgBlur: (val: number) => void;
  bgScale: number;
  setBgScale: (val: number) => void;
}

export const BackgroundControls: React.FC<BackgroundControlsProps> = ({
  bgImage,
  setBgImage,
  bgOpacity,
  setBgOpacity,
  bgBlur,
  setBgBlur,
  bgScale,
  setBgScale,
}) => {
  return (
    <div className="control-section">
      <h4 className="section-title">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="16" 
          height="16" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          style={{ marginRight: '8px', verticalAlign: '-2px', color: 'var(--accent-gold)' }}
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
        Kostumisasi Background Batik
      </h4>
      
      <div className="bg-options-row">
        <button 
          className={`btn btn-bg-opt ${bgImage === '/img/batik.png' ? 'active' : ''}`}
          onClick={() => setBgImage('/img/batik.png')}
        >
          Motif Klasik (Kawung)
        </button>
        <button 
          className={`btn btn-bg-opt ${bgImage === '/img/batik2.png' ? 'active' : ''}`}
          onClick={() => setBgImage('/img/batik2.png')}
        >
          Motif Modern (Floral)
        </button>
      </div>

      <div className="sliders-group" style={{ marginTop: '1rem' }}>
        <div className="control-row">
          <div className="control-header">
            <span className="control-label">Opasitas Batik</span>
            <span className="control-value">{(bgOpacity * 100).toFixed(0)}%</span>
          </div>
          <input 
            type="range" 
            min="0.0" 
            max="0.9" 
            step="0.05" 
            value={bgOpacity}
            onChange={(e) => setBgOpacity(parseFloat(e.target.value))}
          />
        </div>

        <div className="control-row">
          <div className="control-header">
            <span className="control-label">Tingkat Ketajaman (Blur)</span>
            <span className="control-value">{bgBlur === 0 ? 'Sangat Tajam' : `${bgBlur}px`}</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="20" 
            step="1" 
            value={bgBlur}
            onChange={(e) => setBgBlur(parseInt(e.target.value))}
          />
        </div>

        <div className="control-row">
          <div className="control-header">
            <span className="control-label">Ukuran Pola (Motif Scale)</span>
            <span className="control-value">{bgScale}px</span>
          </div>
          <input 
            type="range" 
            min="100" 
            max="600" 
            step="10" 
            value={bgScale}
            onChange={(e) => setBgScale(parseInt(e.target.value))}
          />
        </div>
      </div>
    </div>
  );
};
