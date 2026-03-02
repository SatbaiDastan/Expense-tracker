import React, { useEffect, useState } from 'react';
import { currencies as currencyApi, expenses as expenseApi } from '../api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const categories = ['Food', 'Transport', 'Main', 'Entertainment', 'Shopping', 'Health', 'Education', 'Other'];
const defaultCurrencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'KZT', name: 'Kazakhstan Tenge', symbol: '\u20B8' },
    { code: 'RUB', name: 'Russian Ruble', symbol: '\u20BD' },
    { code: 'EUR', name: 'Euro', symbol: '\u20AC' },
];

const mergeCurrencies = (apiCurrencies) => {
    const map = new Map(defaultCurrencies.map((currency) => [currency.code, currency]));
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

const ExpenseForm = ({ expense, onClose, onSuccess }) => {
    const { user } = useAuth();
    const { t } = useLanguage();
    const [availableCurrencies, setAvailableCurrencies] = useState([]);
    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        category: 'Food',
        date: new Date().toISOString().split('T')[0],
        description: '',
        currency: user?.currency || 'USD',
    });

    useEffect(() => {
        if (expense) {
            setFormData({
                title: expense.title || '',
                amount: expense.amount ?? '',
                category: expense.category || 'Food',
                date: expense.date || new Date().toISOString().split('T')[0],
                description: expense.description || '',
                currency: expense.currency || user?.currency || 'USD',
            });
            return;
        }

        setFormData((prev) => ({
            ...prev,
            currency: user?.currency || prev.currency || 'USD',
        }));
    }, [expense, user]);

    useEffect(() => {
        const loadCurrencies = async () => {
            try {
                const response = await currencyApi.getAll();
                const list = Array.isArray(response.data) ? response.data : [];
                setAvailableCurrencies(mergeCurrencies(list));
            } catch (err) {
                console.error(err);
                setAvailableCurrencies(defaultCurrencies);
            }
        };

        loadCurrencies();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            ...formData,
            currency: formData.currency || user?.currency || 'USD',
        };
        try {
            if (expense) {
                await expenseApi.update(expense.id, payload);
            } else {
                await expenseApi.create(payload);
            }
            onSuccess();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-300">{t('title')}</label>
                    <input
                        type="text"
                        required
                        className="w-full bg-slate-800 border border-white/5 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder-slate-600 text-white"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-300">{t('amount')}</label>
                    <input
                        type="number"
                        step="0.01"
                        required
                        className="w-full bg-slate-800 border border-white/5 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder-slate-600 text-white"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-300">{t('category')}</label>
                    <select
                        className="w-full bg-slate-800 border border-white/5 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all cursor-pointer text-white"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {t(category)}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-300">{t('currency')}</label>
                    <select
                        required
                        className="w-full bg-slate-800 border border-white/5 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all cursor-pointer text-white"
                        value={formData.currency}
                        onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                    >
                        {availableCurrencies.map((currency) => (
                            <option key={currency.code} value={currency.code}>
                                {currency.code} - {currency.name}
                            </option>
                        ))}
                        {availableCurrencies.length === 0 ? (
                            <option value={user?.currency || 'USD'}>{user?.currency || 'USD'}</option>
                        ) : null}
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm font-semibold mb-2 text-slate-300">{t('date')}</label>
                <input
                    type="date"
                    required
                    className="w-full bg-slate-800 border border-white/5 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all text-white"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
            </div>

            <div>
                <label className="block text-sm font-semibold mb-2 text-slate-300">{t('notes')}</label>
                <textarea
                    className="w-full bg-slate-800 border border-white/5 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder-slate-600 text-white h-24"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
            </div>

            <div className="flex justify-end space-x-4 pt-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-8 py-3.5 rounded-xl text-slate-400 font-bold hover:text-white hover:bg-white/5 transition-all"
                >
                    {t('cancel')}
                </button>
                <button
                    type="submit"
                    className="bg-primary-600 hover:bg-primary-500 text-white px-10 py-3.5 rounded-xl font-bold shadow-lg shadow-primary-600/20 transition-all transform hover:translate-y-[-2px]"
                >
                    {expense ? t('update') : t('create')}
                </button>
            </div>
        </form>
    );
};

export default ExpenseForm;
