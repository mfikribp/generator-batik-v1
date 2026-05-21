import React, { useRef, useState, useEffect } from 'react';

interface ComplexPadProps {
  r: number;
  i: number;
  onChange: (r: number, i: number) => void;
}

export const ComplexPad: React.FC<ComplexPadProps> = ({ r, i, onChange }) => {
  const padRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const size = 140; // 140px dimensions

  // Map coordinate values to pixel positions
  const pointerLeft = ((r + 2) / 4) * size;
  const pointerTop = ((-i + 2) / 4) * size;

  const handleInput = (clientX: number, clientY: number) => {
    if (!padRef.current) return;
    const rect = padRef.current.getBoundingClientRect();
    
    let x = clientX - rect.left;
    let y = clientY - rect.top;

    // Clamp coordinates within the pad boundary
    x = Math.max(0, Math.min(size, x));
    y = Math.max(0, Math.min(size, y));

    // Map pixel coordinates to the [-2.0, 2.0] range
    const nextR = (x / size) * 4 - 2;
    const nextI = -((y / size) * 4 - 2);

    onChange(parseFloat(nextR.toFixed(4)), parseFloat(nextI.toFixed(4)));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleInput(e.clientX, e.clientY);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        handleInput(e.clientX, e.clientY);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  // Touch handlers for mobile devices
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    if (e.touches[0]) {
      handleInput(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  useEffect(() => {
    const handleTouchMove = (e: TouchEvent) => {
      if (isDragging) {
        if (e.touches[0]) {
          handleInput(e.touches[0].clientX, e.touches[0].clientY);
        }
      }
    };

    const handleTouchEnd = () => {
      setIsDragging(false);
    };

    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDragging]);

  return (
    <div className="complex-plane-wrapper">
      <div 
        ref={padRef}
        className="complex-plane-pad" 
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        title="Klik atau geser untuk memilih nilai c"
      >
        <div 
          className="coord-pointer" 
          style={{ left: `${pointerLeft}px`, top: `${pointerTop}px` }}
        />
      </div>
      <span className="coord-pad-label">Complex Plane Pad</span>
    </div>
  );
};
