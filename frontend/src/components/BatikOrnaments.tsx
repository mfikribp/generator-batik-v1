import React from 'react';

export const BatikCornerOrnaments: React.FC = () => {
  const kawungPath = (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      {/* Outer elegant border */}
      <circle cx="50" cy="50" r="48" fill="none" stroke="var(--accent-gold)" strokeWidth="0.8" strokeDasharray="3,3" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="var(--accent-gold)" strokeWidth="0.5" />
      
      {/* 4 Petals of the Kawung flower */}
      <ellipse cx="50" cy="24" rx="16" ry="24" fill="none" stroke="var(--accent-gold)" strokeWidth="1.2" />
      <ellipse cx="50" cy="76" rx="16" ry="24" fill="none" stroke="var(--accent-gold)" strokeWidth="1.2" />
      <ellipse cx="24" cy="50" rx="24" ry="16" fill="none" stroke="var(--accent-gold)" strokeWidth="1.2" />
      <ellipse cx="76" cy="50" rx="24" ry="16" fill="none" stroke="var(--accent-gold)" strokeWidth="1.2" />
      
      {/* Center seed and detailing */}
      <circle cx="50" cy="50" r="5" fill="var(--accent-gold)" />
      <circle cx="34" cy="34" r="2.2" fill="var(--accent-gold)" />
      <circle cx="66" cy="34" r="2.2" fill="var(--accent-gold)" />
      <circle cx="34" cy="66" r="2.2" fill="var(--accent-gold)" />
      <circle cx="66" cy="66" r="2.2" fill="var(--accent-gold)" />
      
      {/* Inner petal mathematical accents */}
      <line x1="50" y1="12" x2="50" y2="36" stroke="var(--accent-gold)" strokeWidth="0.6" />
      <line x1="50" y1="64" x2="50" y2="88" stroke="var(--accent-gold)" strokeWidth="0.6" />
      <line x1="12" y1="50" x2="36" y2="50" stroke="var(--accent-gold)" strokeWidth="0.6" />
      <line x1="64" y1="50" x2="88" y2="50" stroke="var(--accent-gold)" strokeWidth="0.6" />
    </svg>
  );

  return (
    <>
      <div className="batik-corner-ornament top-left">{kawungPath}</div>
      <div className="batik-corner-ornament top-right">{kawungPath}</div>
      <div className="batik-corner-ornament bottom-left">{kawungPath}</div>
      <div className="batik-corner-ornament bottom-right">{kawungPath}</div>
    </>
  );
};

export const BatikDivider: React.FC = () => {
  return (
    <div className="batik-divider">
      <svg viewBox="0 0 200 12" width="100%" height="12" preserveAspectRatio="none">
        {/* Intersecting wavy lines creating traditional batik borders */}
        <path 
          d="M 0,6 Q 10,-1 20,6 T 40,6 T 60,6 T 80,6 T 100,6 T 120,6 T 140,6 T 160,6 T 180,6 T 200,6" 
          fill="none" 
          stroke="var(--accent-gold)" 
          strokeWidth="1.2" 
          opacity="0.35"
        />
        <path 
          d="M 0,6 Q 10,13 20,6 T 40,6 T 60,6 T 80,6 T 100,6 T 120,6 T 140,6 T 160,6 T 180,6 T 200,6" 
          fill="none" 
          stroke="var(--accent-gold)" 
          strokeWidth="1.2" 
          opacity="0.35"
        />
        {/* Repeating center core seeds */}
        <circle cx="10" cy="6" r="1.5" fill="var(--accent-gold)" opacity="0.6"/>
        <circle cx="30" cy="6" r="1.5" fill="var(--accent-gold)" opacity="0.6"/>
        <circle cx="50" cy="6" r="1.5" fill="var(--accent-gold)" opacity="0.6"/>
        <circle cx="70" cy="6" r="1.5" fill="var(--accent-gold)" opacity="0.6"/>
        <circle cx="90" cy="6" r="1.5" fill="var(--accent-gold)" opacity="0.6"/>
        <circle cx="110" cy="6" r="1.5" fill="var(--accent-gold)" opacity="0.6"/>
        <circle cx="130" cy="6" r="1.5" fill="var(--accent-gold)" opacity="0.6"/>
        <circle cx="150" cy="6" r="1.5" fill="var(--accent-gold)" opacity="0.6"/>
        <circle cx="170" cy="6" r="1.5" fill="var(--accent-gold)" opacity="0.6"/>
        <circle cx="190" cy="6" r="1.5" fill="var(--accent-gold)" opacity="0.6"/>
      </svg>
    </div>
  );
};
