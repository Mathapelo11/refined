import React from 'react';
import { Theme } from '../types';
import { getIconComponent } from '../constants';
import { CheckCircle2 } from 'lucide-react';

interface ThemeCardProps {
  theme: Theme;
  isSelected: boolean;
  onClick: (theme: Theme) => void;
}

export const ThemeCard: React.FC<ThemeCardProps> = ({ theme, isSelected, onClick }) => {
  return (
    <button
      onClick={() => onClick(theme)}
      className={`
        relative overflow-hidden group p-6 rounded-2xl text-left transition-all duration-300 w-full h-full
        flex flex-col gap-4 border
        ${isSelected 
          ? 'bg-white/80 dark:bg-slate-800/80 border-indigo-500 dark:border-indigo-400 shadow-xl shadow-indigo-500/10 scale-[1.02]' 
          : 'glass-panel border-white/20 dark:border-slate-700/30 hover:bg-white/40 dark:hover:bg-slate-700/40 hover:border-white/40 hover:-translate-y-1 hover:shadow-lg'
        }
      `}
    >
      <div className="flex justify-between items-start w-full">
        <div className={`
          p-3 rounded-2xl transition-all duration-300
          ${isSelected 
            ? 'bg-indigo-600 text-white rotate-3' 
            : 'bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 group-hover:bg-white group-hover:scale-110'
          }
        `}>
          {getIconComponent(theme.iconName)}
        </div>

        {isSelected && (
          <div className="animate-in zoom-in spin-in-90 duration-300">
            <CheckCircle2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          </div>
        )}
      </div>
      
      <div className="mt-2">
        <h3 className={`font-bold text-lg transition-colors ${isSelected ? 'text-indigo-900 dark:text-white' : 'text-slate-800 dark:text-slate-100'}`}>
          {theme.name}
        </h3>
        <p className={`text-sm mt-1 leading-relaxed transition-colors ${isSelected ? 'text-indigo-700/80 dark:text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
          {theme.description}
        </p>
      </div>

      {/* Decorative gradient blob for selected state */}
      {isSelected && (
        <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 opacity-10 rounded-full blur-xl" />
      )}
      
      {/* Hover glow */}
      <div className={`
        absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 dark:from-white/0 dark:via-white/5 dark:to-white/0
        translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none
      `} />
    </button>
  );
};