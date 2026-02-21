
import React from 'react';

interface LogoProps {
  className?: string;
  onClick?: () => void;
}

const Logo: React.FC<LogoProps> = ({ className = "", onClick }) => {
  return (
    <div 
      className={`flex items-center gap-1 font-outfit cursor-pointer group ${className}`}
      onClick={onClick}
    >
      <div className="relative flex items-center">
        <span className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#9d69a3] to-[#69d3c2] transition-all duration-300 group-hover:opacity-80">
          Avagama.ai
        </span>
        <span className="text-[10px] align-top text-slate-300 font-bold mt-[-12px] ml-0.5">TM</span>
      </div>
    </div>
  );
};

export default Logo;
