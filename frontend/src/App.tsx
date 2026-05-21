import React, { useState, useEffect } from 'react';
import { ComplexPad } from './components/ComplexPad';
import { PresetGrid, PRESETS } from './components/PresetGrid';
import type { BatikPreset } from './components/PresetGrid';
import { BackgroundControls } from './components/BackgroundControls';
import { BatikPreview } from './components/BatikPreview';
import { MathExplanation } from './components/MathExplanation';
import { BatikCornerOrnaments, BatikDivider } from './components/BatikOrnaments';

const PALETTES = [
  { id: 'batik', name: 'Classic Batik', class: 'pal-batik' },
  { id: 'warm', name: 'Warm Java', class: 'pal-warm' },
  { id: 'cool', name: 'Cool Ocean', class: 'pal-cool' },
  { id: 'vibrant', name: 'Vibrant Neon', class: 'pal-vibrant' },
  { id: 'pastel', name: 'Pastel Soft', class: 'pal-pastel' },
  { id: 'monochrome', name: 'Monochrome', class: 'pal-monochrome' }
];

export const App: React.FC = () => {
  // Core Fractal Parameters States
  const [r, setR] = useState<number>(-0.7);
  const [i, setI] = useState<number>(0.27015);
  const [iter, setIter] = useState<number>(300);
  const [palette, setPalette] = useState<string>('batik');
  const [resolution, setResolution] = useState<number>(600);
  const [rotate, setRotate] = useState<number>(0);
  const [mirror, setMirror] = useState<boolean>(true);
  const [format, setFormat] = useState<string>('png');
  const [activePresetId, setActivePresetId] = useState<string | null>('kawung');

  // Background Customization States
  const [bgImage, setBgImage] = useState<string>('/img/batik2.png');
  const [bgOpacity, setBgOpacity] = useState<number>(0.12); // Quiet, subtle watermark background (highly comfortable for the eyes)
  const [bgBlur, setBgBlur] = useState<number>(4); // 4px soft blur for a gentle visual look
  const [bgScale, setBgScale] = useState<number>(280); // Tile size in pixels

  // Rendering & Preloading States
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [imageUrl, setImageUrl] = useState<string>('');

  // Handle Preset Click
  const handleSelectPreset = (preset: BatikPreset) => {
    setActivePresetId(preset.id);
    setR(preset.r);
    setI(preset.i);
    setIter(preset.iter);
    setPalette(preset.palette);
    setMirror(preset.mirror);
  };

  // Reset parameters back to default (Batik Kawung preset)
  const handleReset = () => {
    const defaultPreset = PRESETS.find(p => p.id === 'kawung');
    if (defaultPreset) {
      handleSelectPreset(defaultPreset);
    }
  };

  // Debounced Render Effect: triggers when fractal parameters change
  useEffect(() => {
    setIsLoading(true);

    const debounceTimer = setTimeout(() => {
      // Build query string
      const params = new URLSearchParams({
        w: resolution.toString(),
        h: resolution.toString(),
        r: r.toFixed(6),
        i: i.toFixed(6),
        iter: iter.toString(),
        palette: palette,
        rotate: rotate.toString(),
        mirror: mirror ? 'true' : 'false',
        format: format
      });

      const nextUrl = `/generate?${params.toString()}`;

      // Preload image off-screen to avoid blank page flickers
      const tempImg = new Image();
      tempImg.onload = () => {
        setImageUrl(nextUrl);
        setIsLoading(false);
      };
      tempImg.onerror = () => {
        console.error("Failed to render fractal batik.");
        setIsLoading(false);
      };
      tempImg.src = nextUrl;
    }, 150); // 150ms debounce

    return () => clearTimeout(debounceTimer);
  }, [r, i, iter, palette, resolution, rotate, mirror, format]);

  // Handle Image Download
  const handleDownload = () => {
    if (!imageUrl) return;
    const ext = format === 'jpeg' ? 'jpg' : 'png';
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `Batik_Fractal_c(${r.toFixed(3)}_${i.toFixed(3)}).${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* Dynamic fully customizable background elements */}
      <div 
        className="batik-page-background"
        style={{
          backgroundImage: `url(${bgImage})`,
          opacity: bgOpacity,
          filter: `blur(${bgBlur}px)`,
          backgroundSize: `${bgScale}px`,
        }}
      />
      <div className="batik-background-overlay" />

      <header>
        <div className="header-card">
          <BatikCornerOrnaments />
          <div className="header-batik-mandala" />
          <img src="/img/batik.png" alt="Batik Logo" className="header-batik-icon" style={{ zIndex: 2 }} />
          <div className="header-text-group" style={{ zIndex: 2 }}>
            <h1>Batik Fractal Generator</h1>
            <p>
              Aplikasi visualisasi matematika kalkulus lanjut yang menggabungkan keindahan chaos theory 
              <strong> Himpunan Julia </strong> dengan keanggunan motif <strong> Seni Batik Nusantara</strong>.
            </p>
          </div>
          <div className="math-badge" style={{ zIndex: 2 }}>Z<sub>n+1</sub> = Z<sub>n</sub><sup>2</sup> + c</div>
        </div>
      </header>

      <main>
        {/* Left Column: Panel Parameter Kontrol */}
        <section className="glass-panel">
          <BatikCornerOrnaments />
          
          <h2 style={{ zIndex: 2 }}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              style={{ marginRight: '10px', verticalAlign: '-3px', color: 'var(--accent-gold)' }}
            >
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
            </svg>
            Parameter Batik
          </h2>

          {/* Preset Buttons Grid */}
          <div style={{ zIndex: 2 }}>
            <PresetGrid 
              activePresetId={activePresetId}
              onSelectPreset={handleSelectPreset}
            />
          </div>

          <BatikDivider />

          {/* Coordinate Sliders & Visual Complex Plane Pad */}
          <div style={{ zIndex: 2 }}>
            <h4 className="section-title">Konstanta Kompleks (c = r + i)</h4>
            <div className="coord-control-container">
              <ComplexPad 
                r={r}
                i={i}
                onChange={(nextR, nextI) => {
                  setR(nextR);
                  setI(nextI);
                  setActivePresetId(null); // break preset lock on manual coordinate dragging
                }}
              />

              <div className="sliders-group">
                <div className="control-row">
                  <div className="control-header">
                    <span className="control-label">Bagian Riil (r)</span>
                    <span className="control-value">{r.toFixed(4)}</span>
                  </div>
                  <input 
                    type="range" 
                    min="-2.0" 
                    max="2.0" 
                    step="0.001" 
                    value={r}
                    onChange={(e) => {
                      setR(parseFloat(e.target.value));
                      setActivePresetId(null);
                    }}
                  />
                </div>

                <div className="control-row">
                  <div className="control-header">
                    <span className="control-label">Bagian Imajiner (i)</span>
                    <span className="control-value">{i.toFixed(4)}</span>
                  </div>
                  <input 
                    type="range" 
                    min="-2.0" 
                    max="2.0" 
                    step="0.001" 
                    value={i}
                    onChange={(e) => {
                      setI(parseFloat(e.target.value));
                      setActivePresetId(null);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <BatikDivider />

          {/* Iteration Slider */}
          <div className="control-row" style={{ zIndex: 2 }}>
            <div className="control-header">
              <span className="control-label">Kerapatan Fraktal (Max Iterations)</span>
              <span className="control-value">{iter}</span>
            </div>
            <input 
              type="range" 
              min="20" 
              max="800" 
              step="5" 
              value={iter}
              onChange={(e) => setIter(parseInt(e.target.value))}
            />
          </div>

          <BatikDivider />

          {/* Colors Palettes selection grid */}
          <div style={{ zIndex: 2 }}>
            <h4 className="section-title">Palet Warna Batik</h4>
            <div className="palette-select-container">
              {PALETTES.map((pal) => (
                <div
                  key={pal.id}
                  className={`palette-option ${palette === pal.id ? 'active' : ''}`}
                  onClick={() => setPalette(pal.id)}
                >
                  <div className={`palette-preview ${pal.class}`} />
                  <span className="palette-name">{pal.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Background Controls Panel */}
          <div style={{ zIndex: 2 }}>
            <BackgroundControls 
              bgImage={bgImage}
              setBgImage={setBgImage}
              bgOpacity={bgOpacity}
              setBgOpacity={setBgOpacity}
              bgBlur={bgBlur}
              setBgBlur={setBgBlur}
              bgScale={bgScale}
              setBgScale={setBgScale}
            />
          </div>

          <BatikDivider />

          {/* Basic transformations and formats */}
          <div className="config-grid" style={{ zIndex: 2 }}>
            <div className="control-row">
              <span className="control-label">Dimensi Render</span>
              <select 
                value={resolution}
                onChange={(e) => setResolution(parseInt(e.target.value))}
              >
                <option value="600">600 x 600 px (Default)</option>
                <option value="800">800 x 800 px (Detail)</option>
                <option value="1000">1000 x 1000 px (HD)</option>
                <option value="400">400 x 400 px (Cepat)</option>
              </select>
            </div>

            <div className="control-row">
              <span className="control-label">Rotasi</span>
              <select 
                value={rotate}
                onChange={(e) => setRotate(parseInt(e.target.value))}
              >
                <option value="0">Tegak (0°)</option>
                <option value="90">90 Kanan (90°)</option>
                <option value="180">Terbalik (180°)</option>
                <option value="270">90 Kiri (270°)</option>
              </select>
            </div>
          </div>

          <div className="config-grid">
            <div className="toggle-switch-wrapper">
              <span className="toggle-label">Simetri Cermin (Horizontal)</span>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={mirror}
                  onChange={(e) => setMirror(e.target.checked)}
                />
                <span className="slider" />
              </label>
            </div>
            
            <div className="control-row">
              <span className="control-label">Format File</span>
              <select 
                value={format}
                onChange={(e) => setFormat(e.target.value)}
              >
                <option value="png">PNG (Tanpa Kompresi)</option>
                <option value="jpeg">JPEG (Kualitas Tinggi)</option>
              </select>
            </div>
          </div>

          <div className="actions-group">
            <button className="btn btn-secondary" onClick={handleReset}>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="14" 
                height="14" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                style={{ marginRight: '8px', verticalAlign: '-2px' }}
              >
                <path d="M23 4v6h-6"></path>
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
              </svg>
              Reset
            </button>
            <button className="btn btn-primary" onClick={handleDownload}>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="14" 
                height="14" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                style={{ marginRight: '8px', verticalAlign: '-2px' }}
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Unduh Batik
            </button>
          </div>
        </section>

        {/* Right Column: Display Stage & Theory */}
        <section className="stage-panel">
          <BatikPreview 
            imageUrl={imageUrl}
            isLoading={isLoading}
          />
          <MathExplanation />
        </section>
      </main>

      <footer>
        <p>
          Proyek Akhir <strong>Kalkulus Lanjut</strong> — Dibuat dengan{" "}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="12" 
            height="12" 
            viewBox="0 0 24 24" 
            fill="var(--accent-gold)" 
            stroke="var(--accent-gold)" 
            strokeWidth="1"
            style={{ margin: '0 4px', verticalAlign: '-1px', display: 'inline-block' }}
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>{" "}
          memadukan Matematika, Seni Tradisional, dan Teknologi Web Modern.
        </p>
      </footer>
    </>
  );
};

export default App;
