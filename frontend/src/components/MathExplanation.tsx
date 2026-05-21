import React from 'react';
import { BatikCornerOrnaments } from './BatikOrnaments';

export const MathExplanation: React.FC = () => {
  return (
    <div className="math-info-card">
      <BatikCornerOrnaments />
      <div className="math-title" style={{ zIndex: 2 }}>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="18" 
          height="18" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          style={{ marginRight: '8px', verticalAlign: '-3px', color: 'var(--accent-gold)' }}
        >
          <path d="M22 10v12H10M22 22L10 10M2 22L12 2"></path>
        </svg>
        Matematika Di Balik Desain
      </div>
      <p className="math-desc">
        Gambar batik di atas dibangun menggunakan persamaan rekursif kompleks pada bidang kalkulus bilangan kompleks:
      </p>
      <div className="math-formula">Z<sub>n+1</sub> = Z<sub>n</sub><sup>2</sup> + c</div>
      <p className="math-desc">
        Di mana <strong>Z</strong> dan <strong>c</strong> adalah bilangan kompleks. Setiap piksel di bidang kartesius dipetakan sebagai titik awal <strong>Z<sub>0</sub></strong>. Persamaan diulang terus-menerus (diiterasi). 
        Jika nilai mutlak Z melompat ke tak hingga, titik tersebut berada di luar himpunan Julia. Kecepatan loncatan tersebut dipetakan menjadi warna-warna cantik yang menghasilkan garis meliuk anggun mirip motif <strong>Batik Tulis Tradisional</strong>.
      </p>
    </div>
  );
};
