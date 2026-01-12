import React from 'react';

export const Logo: React.FC = () => {
  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      {/* Background circle */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent-hover/20 rounded-full"></div>
      
      {/* Three animated dots */}
      <div className="relative w-8 h-8">
        {/* Dot 1 - Top */}
        <div className="absolute w-2 h-2 bg-accent rounded-full animate-logo-dot1"></div>
        
        {/* Dot 2 - Bottom Left */}
        <div className="absolute w-2 h-2 bg-white rounded-full animate-logo-dot2"></div>
        
        {/* Dot 3 - Bottom Right */}
        <div className="absolute w-2 h-2 bg-accent rounded-full animate-logo-dot3"></div>
      </div>
    </div>
  );
};