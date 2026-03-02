import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const LanguageSwitcher = ({ className = "" }) => {
    const { lang, changeLanguage } = useLanguage();

    const languages = [
        { code: 'en', label: 'EN' },
        { code: 'ru', label: 'RU' },
        { code: 'kk', label: 'KZ' }
    ];

    return (
        <div className={`flex bg-slate-900/50 border border-white/5 p-1 rounded-xl ${className}`}>
            {languages.map((l) => (
                <button
                    key={l.code}
                    onClick={() => changeLanguage(l.code)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${lang === l.code
                            ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20'
                            : 'text-slate-500 hover:text-white'
                        }`}
                >
                    {l.label}
                </button>
            ))}
        </div>
    );
};

export default LanguageSwitcher;
