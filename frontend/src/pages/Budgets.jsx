import React, { useState, useEffect } from 'react';
import { budgets as budgetsApi } from '../api';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { Target, AlertCircle, Save, Trash2, Plus } from 'lucide-react';

const Budgets = () => {
    const [budgets, setBudgets] = useState([]);
    const [loading, setLoading] = useState(true);
    const { t, lang } = useLanguage();
    const { formatAmount } = useCurrency();
    const [newBudget, setNewBudget] = useState({
        category: 'Food',
        limitAmount: '',
        month: new Date().toISOString().slice(0, 7) // YYYY-MM
    });

    const categories = ['Food', 'Transport', 'Main', 'Entertainment', 'Shopping', 'Health', 'Education', 'Other'];

    useEffect(() => {
        fetchBudgets();
    }, [lang]); // Re-fetch budgets when language changes

    const fetchBudgets = async () => {
        try {
            const res = await budgetsApi.getAll();
            setBudgets(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            await budgetsApi.save(newBudget);
            fetchBudgets();
            setNewBudget({ ...newBudget, limitAmount: '' });
        } catch (err) {
            alert('Failed to save budget');
        }
    };

    const handleDelete = async (id) => {
        try {
            await budgetsApi.delete(id);
            fetchBudgets();
        } catch (err) {
            alert('Failed to delete budget');
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
            <div className="flex justify-between items-end border-b border-white/5 pb-8">
                <div>
                    <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">{t('monthlyLimits')}</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">{t('setSpendingBoundaries')}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Form Section */}
                <div className="bg-white dark:bg-slate-900/50 p-8 rounded-[2.5rem] border border-slate-200 dark:border-white/5 shadow-2xl backdrop-blur-xl h-fit">
                    <div className="flex items-center space-x-4 mb-8">
                        <div className="bg-primary-500/10 p-3 rounded-2xl">
                            <Plus className="text-primary-500" size={24} />
                        </div>
                        <h3 className="text-xl font-bold dark:text-white">{t('newBudget')}</h3>
                    </div>

                    <form onSubmit={handleSave} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300 ml-1">{t('category')}</label>
                            <select
                                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary-500 text-slate-900 dark:text-white font-bold"
                                value={newBudget.category}
                                onChange={(e) => setNewBudget({ ...newBudget, category: e.target.value })}
                            >
                                {categories.map(c => <option key={c} value={c}>{t(c)}</option>)}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300 ml-1">{t('limitAmount')}</label>
                            <input
                                type="number"
                                required
                                placeholder="0.00"
                                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary-500 text-slate-900 dark:text-white font-bold"
                                value={newBudget.limitAmount}
                                onChange={(e) => setNewBudget({ ...newBudget, limitAmount: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300 ml-1">{t('month')}</label>
                            <input
                                type="month"
                                required
                                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary-500 text-slate-900 dark:text-white font-bold"
                                value={newBudget.month}
                                onChange={(e) => setNewBudget({ ...newBudget, month: e.target.value })}
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-primary-600 hover:bg-primary-500 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-primary-500/20 active:scale-[0.98]"
                        >
                            <Save size={20} className="inline mr-2" />
                            {t('setLimit')}
                        </button>
                    </form>
                </div>

                {/* List Section */}
                <div className="lg:col-span-2 space-y-4">
                    {budgets.length === 0 ? (
                        <div className="p-20 text-center bg-slate-50 dark:bg-white/5 rounded-[2.5rem] border border-dashed border-slate-300 dark:border-white/10">
                            <Target size={48} className="mx-auto text-slate-400 mb-4 opacity-50" />
                            <p className="text-slate-500 font-bold">{t('noBudgetsSet')}</p>
                        </div>
                    ) : (
                        budgets.map(budget => (
                            <div key={budget.id} className="bg-white dark:bg-slate-900/50 p-6 rounded-3xl border border-slate-200 dark:border-white/5 flex items-center justify-between group">
                                <div className="flex items-center space-x-6">
                                    <div className="bg-primary-500/10 p-4 rounded-2xl">
                                        <Target className="text-primary-500" size={24} />
                                    </div>
                                    <div>
                                        <div className="flex items-center space-x-3">
                                            <h4 className="text-lg font-black dark:text-white">{t(budget.category)}</h4>
                                            <span className="text-xs bg-slate-100 dark:bg-white/10 px-3 py-1 rounded-full font-bold dark:text-slate-400">
                                                {budget.month}
                                            </span>
                                        </div>
                                        <p className="text-slate-500 font-medium">{t('monthlyLimit')}: <span className="text-slate-900 dark:text-white font-bold">{formatAmount(budget.limitAmount, budget.currency)}</span></p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleDelete(budget.id)}
                                    className="p-3 bg-red-500/10 hover:bg-red-500/20 rounded-xl text-red-400 transition-all opacity-0 group-hover:opacity-100"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Budgets;
