import React from 'react';

interface BatikPreviewProps {
  imageUrl: string;
  isLoading: boolean;
}

export const BatikPreview: React.FC<BatikPreviewProps> = ({
  imageUrl,
  isLoading,
}) => {
  return (
    <div className="preview-card">
      <div className={`loader-overlay ${isLoading ? 'active' : ''}`}>
        <div className="batik-spinner"></div>
        <div className="loader-text">Menenun Fraktal Batik...</div>
      </div>
      <img 
        id="fractal-image" 
        src={imageUrl || undefined} 
        alt="Pratinjau Fraktal Batik"
        style={{ opacity: isLoading ? 0.3 : 1 }}
      />
    </div>
  );
};
