import React, { useEffect, useState } from 'react';
import { DollarSign, Euro } from 'lucide-react';
import { currencies, user } from '../api';
import { useLanguage } from '../context/LanguageContext';

const fallbackCurrencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'KZT', name: 'Kazakhstan Tenge', symbol: '\u20B8' },
    { code: 'RUB', name: 'Russian Ruble', symbol: '\u20BD' },
    { code: 'EUR', name: 'Euro', symbol: '\u20AC' },
];

const mergeCurrencies = (apiCurrencies) => {
    const map = new Map(fallbackCurrencies.map((currency) => [currency.code, currency]));
    apiCurrencies.forEach((currency) => {
        if (currency?.code) {
            map.set(currency.code, {
                ...map.get(currency.code),
                ...currency,
            });
        }
    });
    return Array.from(map.values());
};

const CurrencySelector = ({ currentCurrency, onCurrencyChange }) => {
    const { t } = useLanguage();
    const [availableCurrencies, setAvailableCurrencies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCurrency, setSelectedCurrency] = useState(currentCurrency || 'USD');

    const currencyIcons = {
        USD: DollarSign,
        RUB: '\u20BD',
        KZT: '\u20B8',
        EUR: Euro,
    };

    useEffect(() => {
        fetchCurrencies();
    }, []);

    useEffect(() => {
        setSelectedCurrency(currentCurrency || 'USD');
    }, [currentCurrency]);

    const fetchCurrencies = async () => {
        try {
            const res = await currencies.getAll();
            const list = Array.isArray(res.data) ? res.data : [];
            setAvailableCurrencies(mergeCurrencies(list));
        } catch (err) {
            console.error('Failed to fetch currencies:', err);
            setAvailableCurrencies(fallbackCurrencies);
        } finally {
            setLoading(false);
        }
    };

    const handleCurrencyChange = async (currencyCode) => {
        try {
            await user.updateCurrency(currencyCode);
            setSelectedCurrency(currencyCode);
            if (onCurrencyChange) {
                onCurrencyChange(currencyCode);
            }
        } catch (err) {
            console.error('Failed to update currency:', err);
        }
    };

    if (loading) {
        return (
            <div className="animate-pulse">
                <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-xl" />
            </div>
        );
    }

    return (
        <div className="space-y-2">
            <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300 ml-1">
                {t('currency')}
            </label>
            <div className="grid grid-cols-2 gap-2">
                {availableCurrencies.map((currency) => {
                    const Icon = currencyIcons[currency.code];
                    const isTextSymbol = typeof Icon === 'string';
                    return (
                        <button
                            key={currency.code}
                            onClick={() => handleCurrencyChange(currency.code)}
                            className={`flex items-center space-x-2 p-3 rounded-xl border-2 transition-all ${
                                selectedCurrency === currency.code
                                    ? 'border-primary-500 bg-primary-500/10 text-primary-600 dark:text-primary-400'
                                    : 'border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 text-slate-600 dark:text-slate-400'
                            }`}
                        >
                            {Icon && !isTextSymbol && <Icon size={20} />}
                            {isTextSymbol && <span className="text-lg font-bold leading-none">{Icon}</span>}
                            {!Icon && <span className="text-lg font-bold leading-none">{currency.symbol || '$'}</span>}
                            <div className="text-left">
                                <div className="font-bold text-sm">{currency.code}</div>
                                <div className="text-xs opacity-75">{currency.name}</div>
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default CurrencySelector;
