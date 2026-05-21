import React from 'react';

export interface BatikPreset {
  id: string;
  name: string;
  r: number;
  i: number;
  iter: number;
  palette: string;
  mirror: boolean;
  desc: string;
}

export const PRESETS: BatikPreset[] = [
  { id: 'kawung', name: 'Batik Kawung', r: -0.75, i: 0.11, iter: 320, palette: 'batik', mirror: true, desc: 'Pola geometris bulat simetris 4 arah' },
  { id: 'parang', name: 'Batik Parang', r: -0.7269, i: 0.1889, iter: 400, palette: 'warm', mirror: true, desc: 'Pola lereng miring diagonal meliuk' },
  { id: 'megamendung', name: 'Mega Mendung', r: -0.4, i: 0.6, iter: 280, palette: 'cool', mirror: false, desc: 'Pola awan megah berlapis dengan gradasi sejuk' },
  { id: 'keongemas', name: 'Keong Emas', r: -0.8, i: 0.156, iter: 450, palette: 'vibrant', mirror: true, desc: 'Pola spiral melingkar konsentris warna emas' },
  { id: 'pusparimba', name: 'Puspa Rimba', r: -0.7, i: 0.27015, iter: 300, palette: 'pastel', mirror: true, desc: 'Detail halus mirip dedaunan liar rimba' }
];

interface PresetGridProps {
  activePresetId: string | null;
  onSelectPreset: (preset: BatikPreset) => void;
}

export const PresetGrid: React.FC<PresetGridProps> = ({ activePresetId, onSelectPreset }) => {
  return (
    <div>
      <h4 className="section-title">Motif Presets</h4>
      <div className="preset-grid">
        {PRESETS.map((preset) => (
          <div
            key={preset.id}
            className={`preset-card ${activePresetId === preset.id ? 'active' : ''}`}
            onClick={() => onSelectPreset(preset)}
          >
            <h3>{preset.name}</h3>
            <p>c = {preset.r} + {preset.i}i</p>
          </div>
        ))}
      </div>
    </div>
  );
};
