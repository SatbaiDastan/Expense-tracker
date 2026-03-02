import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter, Edit2, Trash2, X } from 'lucide-react';
import { expenses as expenseApi } from '../api';
import ExpenseForm from '../components/ExpenseForm';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';

const Expenses = () => {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingExpense, setEditingExpense] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');
    const [sortBy, setSortBy] = useState('date');
    const { t } = useLanguage();
    const { formatAmount } = useCurrency();

    const categories = ['All', 'Food', 'Transport', 'Main', 'Entertainment', 'Shopping', 'Health', 'Education', 'Other'];

    useEffect(() => {
        fetchExpenses();
    }, []);

    const fetchExpenses = async () => {
        try {
            const response = await expenseApi.getAll();
            setExpenses(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm(t('areYouSure'))) {
            try {
                await expenseApi.delete(id);
                fetchExpenses();
            } catch (err) {
                alert(t('deleteFailed'));
            }
        }
    };

    const downloadBlob = (blob, fallbackFileName) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fallbackFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
    };

    const handleExportPdf = async () => {
        try {
            const response = await expenseApi.exportPdf();
            downloadBlob(response.data, 'expenses.pdf');
        } catch (err) {
            console.error(err);
            alert('PDF export failed');
        }
    };

    const handleExportExcel = async () => {
        try {
            const response = await expenseApi.exportExcel();
            downloadBlob(response.data, 'expenses.xlsx');
        } catch (err) {
            console.error(err);
            alert('Excel export failed');
        }
    };

    const handleEdit = (expense) => {
        setEditingExpense(expense);
        setShowForm(true);
    };

    // Updated filteredExpenses logic as per instruction
    const filteredExpenses = expenses
        .filter(exp => {
            const matchesSearch = exp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                exp.description?.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = filterCategory === 'All' || exp.category === filterCategory;
            return matchesSearch && matchesCategory;
        })
        .sort((a, b) => {
            if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
            if (sortBy === 'amount') return b.amount - a.amount;
            return 0;
        });

    return (
        <div className="max-w-7xl mx-auto space-y-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8">
                <div>
                    <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">{t('transactions')}</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">{t('detailedHistory')}</p>
                </div>
                <div className="flex flex-wrap gap-4">
                    <button
                        onClick={handleExportPdf}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 text-slate-700 dark:text-slate-300 px-6 py-4 rounded-2xl flex items-center space-x-3 transition-all hover:bg-slate-50 dark:hover:bg-slate-800 font-bold"
                    >
                        <span>PDF</span>
                    </button>
                    <button
                        onClick={handleExportExcel}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 text-slate-700 dark:text-slate-300 px-6 py-4 rounded-2xl flex items-center space-x-3 transition-all hover:bg-slate-50 dark:hover:bg-slate-800 font-bold"
                    >
                        <span>Excel</span>
                    </button>
                    <button
                        onClick={() => { setEditingExpense(null); setShowForm(true); }}
                        className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-4 rounded-2xl flex items-center space-x-3 transition-all transform hover:translate-y-[-2px] shadow-lg shadow-primary-600/20 font-bold"
                    >
                        <Plus size={24} />
                        <span>{t('newExpense')}</span>
                    </button>
                </div>
            </div>

            <div className="bg-slate-100/40 dark:bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-slate-200 dark:border-white/5 shadow-2xl">
                <div className="flex flex-col lg:flex-row gap-6 mb-10">
                    <div className="flex-1 relative group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-500 transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder={t('searchPlaceholder')}
                            className="w-full bg-white dark:bg-slate-950/50 border border-slate-200 dark:border-white/5 rounded-2xl pl-14 pr-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder-slate-400 dark:placeholder-slate-600 text-slate-900 dark:text-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-wrap gap-4">
                        <div className="relative">
                            <Filter className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <select
                                className="bg-white dark:bg-slate-950/50 border border-slate-200 dark:border-white/5 rounded-2xl pl-14 pr-10 py-4 appearance-none focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all cursor-pointer text-slate-900 dark:text-white font-medium"
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                            >
                                {categories.map(c => <option key={c} value={c}>{t(c)}</option>)}
                            </select>
                        </div>
                        <select
                            className="bg-white dark:bg-slate-950/50 border border-slate-200 dark:border-white/5 rounded-2xl px-6 py-4 appearance-none focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all cursor-pointer text-slate-900 dark:text-white font-medium"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="date">{t('latestFirst')}</option>
                            <option value="amount">{t('highestAmount')}</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full border-separate border-spacing-y-4">
                        <thead>
                            <tr className="text-slate-500 text-xs uppercase tracking-[0.2em] font-black">
                                <th className="px-6 py-4 text-left">{t('description')}</th>
                                <th className="px-6 py-4 text-left">{t('category')}</th>
                                <th className="px-6 py-4 text-left">{t('date')}</th>
                                <th className="px-6 py-4 text-right">{t('amount')}</th>
                                <th className="px-6 py-4 text-center">{t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredExpenses.map((expense) => (
                                <tr key={expense.id} className="group bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-all rounded-[1.5rem]">
                                    <td className="px-6 py-6 rounded-l-[1.5rem]">
                                        <div className="flex flex-col text-left">
                                            <span className="text-slate-900 dark:text-white font-bold text-lg">{expense.title}</span>
                                            <span className="text-slate-500 dark:text-slate-500 text-sm font-medium">{expense.description || t('noNotes')}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6 text-left">
                                        <span className="bg-primary-500/10 text-primary-600 dark:text-primary-400 px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider">
                                            {t(expense.category)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-6 text-slate-500 dark:text-slate-400 font-medium text-left">{expense.date}</td>
                                    <td className="px-6 py-6 text-right">
                                        <span className="text-2xl font-black text-slate-900 dark:text-white">{formatAmount(expense.amount, expense.currency)}</span>
                                    </td>
                                    <td className="px-6 py-6 rounded-r-[1.5rem] text-center">
                                        <div className="flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => handleEdit(expense)} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white transition-all border border-white/5">
                                                <Edit2 size={18} />
                                            </button>
                                            <button onClick={() => handleDelete(expense.id)} className="p-3 bg-red-500/10 hover:bg-red-500/20 rounded-xl text-red-400 hover:text-red-300 transition-all border border-red-500/10">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredExpenses.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="5" className="text-center py-20">
                                        <div className="flex flex-col items-center">
                                            <div className="bg-white/5 p-6 rounded-full mb-4">
                                                <Search size={40} className="text-slate-700" />
                                            </div>
                                            <p className="text-slate-500 text-xl font-bold">{t('noTransactions')}</p>
                                            <p className="text-slate-600">{t('adjustFilters')}</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showForm && (
                <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
                    <div className="bg-slate-900 w-full max-w-xl rounded-[2.5rem] border border-white/10 p-10 shadow-3xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-primary-500"></div>
                        <button
                            onClick={() => setShowForm(false)}
                            className="absolute right-8 top-8 text-slate-500 hover:text-white transition-colors"
                        >
                            <X size={28} />
                        </button>
                        <div className="mb-8">
                            <h3 className="text-3xl font-black text-white">
                                {editingExpense ? t('modify') : t('create')} {t('transaction')}
                            </h3>
                            <p className="text-slate-500 font-medium">{t('captureDetails')}</p>
                        </div>
                        <ExpenseForm
                            expense={editingExpense}
                            onClose={() => setShowForm(false)}
                            onSuccess={() => { setShowForm(false); fetchExpenses(); }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Expenses;
