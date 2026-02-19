
import React from 'react';
import { Language } from '../types';

interface Props {
  current: Language;
  onChange: (lang: Language) => void;
}

export const LanguageSwitcher: React.FC<Props> = ({ current, onChange }) => {
  return (
    <div className="flex gap-2 text-xs font-medium">
      <button 
        onClick={() => onChange(Language.ZH_HK)}
        className={`px-2 py-1 rounded transition ${current === Language.ZH_HK ? 'bg-emerald-800 text-white' : 'bg-stone-200 text-stone-600'}`}
      >
        繁
      </button>
      <button 
        onClick={() => onChange(Language.ZH_CN)}
        className={`px-2 py-1 rounded transition ${current === Language.ZH_CN ? 'bg-emerald-800 text-white' : 'bg-stone-200 text-stone-600'}`}
      >
        簡
      </button>
      <button 
        onClick={() => onChange(Language.EN)}
        className={`px-2 py-1 rounded transition ${current === Language.EN ? 'bg-emerald-800 text-white' : 'bg-stone-200 text-stone-600'}`}
      >
        EN
      </button>
    </div>
  );
};
