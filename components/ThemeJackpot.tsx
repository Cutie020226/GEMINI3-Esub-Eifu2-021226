import React, { useState, useEffect } from 'react';
import { PainterStyle, ThemePalette } from '../types';
import { PAINTER_PALETTES, TRANSLATIONS } from '../constants';
import { Palette, Dices } from 'lucide-react';

interface Props {
  currentStyle: PainterStyle;
  onStyleChange: (style: PainterStyle) => void;
  lang: 'en' | 'zh-TW';
}

const ThemeJackpot: React.FC<Props> = ({ currentStyle, onStyleChange, lang }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [displayStyle, setDisplayStyle] = useState<PainterStyle>(currentStyle);
  
  const styles = Object.keys(PAINTER_PALETTES) as PainterStyle[];

  const handleSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);

    let count = 0;
    const maxSpins = 20;
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * styles.length);
      setDisplayStyle(styles[randomIndex]);
      count++;
      if (count >= maxSpins) {
        clearInterval(interval);
        const finalIndex = Math.floor(Math.random() * styles.length);
        const finalStyle = styles[finalIndex];
        setDisplayStyle(finalStyle);
        onStyleChange(finalStyle);
        setIsSpinning(false);
      }
    }, 100);
  };

  return (
    <div className="flex flex-col items-center gap-2 p-4 bg-surface dark:bg-darkSurface rounded-xl shadow-lg border border-primary/20">
      <div className="text-sm font-semibold text-text dark:text-darkText flex items-center gap-2">
        <Palette size={16} />
        {TRANSLATIONS[lang].jackpot.label}: <span className="text-primary font-bold">{PAINTER_PALETTES[displayStyle].name}</span>
      </div>
      
      <button
        onClick={handleSpin}
        disabled={isSpinning}
        className={`
          relative overflow-hidden w-full py-2 px-4 rounded-lg font-bold text-white transition-all transform hover:scale-105 active:scale-95
          flex items-center justify-center gap-2 shadow-md
        `}
        style={{ backgroundColor: PAINTER_PALETTES[displayStyle].primary }}
      >
         <Dices className={isSpinning ? 'animate-spin' : ''} />
         {isSpinning ? '...' : TRANSLATIONS[lang].jackpot.spin}
      </button>

      {/* Mini preview bar */}
      <div className="flex gap-1 mt-2">
        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: PAINTER_PALETTES[displayStyle].primary }}></div>
        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: PAINTER_PALETTES[displayStyle].secondary }}></div>
        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: PAINTER_PALETTES[displayStyle].accent }}></div>
      </div>
    </div>
  );
};

export default ThemeJackpot;