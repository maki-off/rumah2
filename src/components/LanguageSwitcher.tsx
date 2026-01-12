import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe } from 'lucide-react';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center space-x-2">
      <Globe size={18} className="text-white/70" />
      <div className="flex items-center space-x-1 bg-white/10 rounded-lg p-1">
        <button
          onClick={() => setLanguage('ru')}
          className={`px-3 py-1 text-xs font-roboto font-medium rounded transition-all duration-200 ${
            language === 'ru'
              ? 'bg-accent text-white'
              : 'text-white/70 hover:text-white'
          }`}
        >
          RU
        </button>
        <button
          onClick={() => setLanguage('en')}
          className={`px-3 py-1 text-xs font-roboto font-medium rounded transition-all duration-200 ${
            language === 'en'
              ? 'bg-accent text-white'
              : 'text-white/70 hover:text-white'
          }`}
        >
          EN
        </button>
      </div>
    </div>
  );
};
