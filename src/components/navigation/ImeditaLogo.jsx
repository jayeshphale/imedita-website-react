import React from 'react';
import localLogo from '../../assets/imedita-logo.png';

export const ImeditaLogo = ({ className = "", height = 48 }) => {
  return (
    <img 
      src={localLogo} 
      alt="I-MEDITA - Training | Development | Placement" 
      height={height}
      width={Math.round(height * 3.55)}
      decoding="async"
      className={`imedita-brand-logo ${className}`}
      style={{
        height: `${height}px`,
        width: 'auto',
        display: 'block',
        objectFit: 'contain'
      }}
    />
  );
};
