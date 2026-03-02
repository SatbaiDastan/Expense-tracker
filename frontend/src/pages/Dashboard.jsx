import React, { useEffect, useMemo, useState } from 'react';
import { expenses as expenseApi, income as incomeApi } from '../api';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Wallet, TrendingDown, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { useAuth } from '../context/AuthContext';

const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444'];

const Dashboard = () => {
    const [expenses, setExpenses] = useState([]);
    const [allIncomes, setAllIncomes] = useState([]);
    const [incomeData, setIncomeData] = useState({ amount: '', currency: 'USD' });
    const [savingIncome, setSavingIncome] = useState(false);
    const [period, setPeriod] = useState('today'); // today | month | year
    const [loading, setLoading] = useState(true);
    const { t, lang } = useLanguage();
    const { formatAmount } = useCurrency();
    const { user } = useAuth();

    const getCurrentMonth = () => {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    };

    const getIncomeCacheKey = () => {
        const userKey = user?.id || user?.username || 'user';
        return `income_cache_${userKey}_${getCurrentMonth()}`;
    };

    useEffect(() => {
        if (!user) return;
        fetchData();
    }, [user?.id, user?.username]);

    const fetchData = async () => {
        try {
            const cached = localStorage.getItem(getIncomeCacheKey());
            if (cached) {
                const parsed = JSON.parse(cached);
                if (Array.isArray(parsed)) {
                    setAllIncomes(parsed);
                }
            }

            const [expensesRes, incomesRes] = await Promise.all([
                expenseApi.getAll(),
                incomeApi.getAll(),
            ]);

            const fetchedExpenses = Array.isArray(expensesRes.data) ? expensesRes.data : [];
            const fetchedIncomes = Array.isArray(incomesRes.data) ? incomesRes.data : [];

            setExpenses(fetchedExpenses);
            setAllIncomes(fetchedIncomes);
            localStorage.setItem(getIncomeCacheKey(), JSON.stringify(fetchedIncomes));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const saveIncome = async () => {
        setSavingIncome(true);
        try {
            const payload = {
                month: getCurrentMonth(),
                amount: Number(incomeData.amount) || 0,
                currency: incomeData.currency || 'USD',
            };
            const res = await incomeApi.saveCurrent(payload);
            setAllIncomes((prev) => {
                const next = prev.filter(
                    (item) => !(item.month === res.data.month && item.currency === res.data.currency)
                );
                next.push(res.data);
                localStorage.setItem(getIncomeCacheKey(), JSON.stringify(next));
                return next;
            });
            setIncomeData((prev) => ({ ...prev, amount: '' }));
        } catch (err) {
            console.error(err);
            alert('Failed to save monthly income');
        } finally {
            setSavingIncome(false);
        }
    };

    const withCurrency = useMemo(
        () =>
            expenses.map((exp) => ({
                ...exp,
                currency: exp.currency || 'USD',
            })),
        [expenses]
    );

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const currentDate = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    const filteredExpenses = withCurrency.filter((exp) => {
        const date = new Date(exp.date);
        if (period === 'today') return exp.date === currentDate;
        if (period === 'month') return date.getFullYear() === currentYear && date.getMonth() === currentMonth;
        return date.getFullYear() === currentYear;
    });

    const filteredIncomes = allIncomes.filter((income) => {
        if (!income?.month) return false;
        if (period === 'year') return income.month.startsWith(`${currentYear}-`);
        return income.month === getCurrentMonth();
    });

    const sumByCurrency = (list, amountGetter) =>
        list.reduce((acc, item) => {
            const currency = item.currency || 'USD';
            const amount = amountGetter(item);
            acc[currency] = (acc[currency] || 0) + amount;
            return acc;
        }, {});

    const amountsByCurrency = sumByCurrency(filteredExpenses, (x) => x.amount || 0);

    const avgByCurrency = Object.entries(
        filteredExpenses.reduce((acc, exp) => {
            const c = exp.currency || 'USD';
            if (!acc[c]) acc[c] = { sum: 0, count: 0 };
            acc[c].sum += exp.amount || 0;
            acc[c].count += 1;
            return acc;
        }, {})
    ).reduce((acc, [currency, data]) => {
        acc[currency] = data.count ? data.sum / data.count : 0;
        return acc;
    }, {});

    const periodByCurrency = amountsByCurrency;
    const incomeByCurrency = sumByCurrency(filteredIncomes, (x) => x.amount || 0);

    const balanceByCurrency = { ...incomeByCurrency };
    Object.entries(periodByCurrency).forEach(([currency, amount]) => {
        balanceByCurrency[currency] = (balanceByCurrency[currency] || 0) - amount;
    });

    const formatCurrencyList = (stats) => {
        const entries = Object.entries(stats);
        if (entries.length === 0) {
            return <p className="text-4xl font-black text-slate-900 dark:text-white">{formatAmount(0)}</p>;
        }
        return (
            <div className="space-y-1">
                {entries.sort(([a], [b]) => a.localeCompare(b)).map(([currency, amount]) => (
                    <p key={currency} className="text-3xl font-black text-slate-900 dark:text-white">
                        {formatAmount(amount, currency)}
                    </p>
                ))}
            </div>
        );
    };

    const uiTextByLang = {
        en: {
            incomeTitle: 'Current Period Income',
            saveIncome: 'Save Income',
            saving: 'Saving...',
            incomeHint: 'Income is saved by currency and month.',
            balance: 'Balance',
        },
        ru: {
            incomeTitle: '\u0414\u043e\u0445\u043e\u0434 \u0437\u0430 \u0442\u0435\u043a\u0443\u0449\u0438\u0439 \u043f\u0435\u0440\u0438\u043e\u0434',
            saveIncome: '\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u0434\u043e\u0445\u043e\u0434',
            saving: '\u0421\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0438\u0435...',
            incomeHint: '\u0414\u043e\u0445\u043e\u0434 \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u0435\u0442\u0441\u044f \u043f\u043e \u0432\u0430\u043b\u044e\u0442\u0435 \u0438 \u043c\u0435\u0441\u044f\u0446\u0443.',
            balance: '\u0411\u0430\u043b\u0430\u043d\u0441',
        },
        kk: {
            incomeTitle: '\u0410\u0493\u044b\u043c\u0434\u0430\u0493\u044b \u043a\u0435\u0437\u0435\u04a3 \u0442\u0430\u0431\u044b\u0441\u044b',
            saveIncome: '\u0422\u0430\u0431\u044b\u0441\u0442\u044b \u0441\u0430\u049b\u0442\u0430\u0443',
            saving: '\u0421\u0430\u049b\u0442\u0430\u043b\u0443\u0434\u0430...',
            incomeHint: '\u0422\u0430\u0431\u044b\u0441 \u0432\u0430\u043b\u044e\u0442\u0430 \u0436\u04d9\u043d\u0435 \u0430\u0439 \u0431\u043e\u0439\u044b\u043d\u0448\u0430 \u0441\u0430\u049b\u0442\u0430\u043b\u0430\u0434\u044b.',
            balance: '\u0411\u0430\u043b\u0430\u043d\u0441',
        },
    };
    const uiText = uiTextByLang[lang] || uiTextByLang.en;

    const categoryData = Object.entries(
        filteredExpenses.reduce((acc, exp) => {
            const key = `${t(exp.category)} (${exp.currency})`;
            acc[key] = (acc[key] || 0) + (exp.amount || 0);
            return acc;
        }, {})
    ).map(([name, value]) => ({ name, value }));

    const dateData = Object.entries(
        filteredExpenses.reduce((acc, exp) => {
            const key = `${exp.date} (${exp.currency})`;
            acc[key] = (acc[key] || 0) + (exp.amount || 0);
            return acc;
        }, {})
    ).map(([date, amount]) => ({ date, amount }));

    if (loading) return <div className="p-8 text-center text-slate-400">Loading...</div>;

    return (
        <div className="max-w-7xl mx-auto space-y-10 py-6">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8">
                <div>
                    <h2 className="text-4xl font-black text-white tracking-tight mb-2">{t('financialInsights')}</h2>
                    <p className="text-slate-400 text-lg font-medium">{t('trackingWealth')}</p>
                </div>
                <div className="flex bg-slate-900 border border-white/5 p-1 rounded-2xl">
                    <button onClick={() => setPeriod('today')} className={`px-6 py-2.5 rounded-xl font-bold transition-all ${period === 'today' ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20' : 'text-slate-500 hover:text-white'}`}>{t('today')}</button>
                    <button onClick={() => setPeriod('month')} className={`px-6 py-2.5 rounded-xl font-bold transition-all ${period === 'month' ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20' : 'text-slate-500 hover:text-white'}`}>{t('thisMonth')}</button>
                    <button onClick={() => setPeriod('year')} className={`px-6 py-2.5 rounded-xl font-bold transition-all ${period === 'year' ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20' : 'text-slate-500 hover:text-white'}`}>{t('thisYear')}</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                <div className="group bg-slate-100/40 dark:bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2rem] border border-slate-200 dark:border-white/5 shadow-2xl">
                    <div className="flex items-center justify-between mb-6">
                        <div className="bg-primary-500/20 p-4 rounded-2xl text-primary-500"><Wallet size={28} /></div>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-xs mb-1">{t('totalSpending')}</p>
                    {formatCurrencyList(amountsByCurrency)}
                </div>

                <div className="group bg-slate-100/40 dark:bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2rem] border border-slate-200 dark:border-white/5 shadow-2xl">
                    <div className="flex items-center justify-between mb-6">
                        <div className="bg-purple-500/20 p-4 rounded-2xl text-purple-500"><TrendingDown size={28} /></div>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-xs mb-1">{t('avgTransaction')}</p>
                    {formatCurrencyList(avgByCurrency)}
                </div>

                <div className="group bg-slate-100/40 dark:bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2rem] border border-slate-200 dark:border-white/5 shadow-2xl">
                    <div className="flex items-center justify-between mb-6">
                        <div className="bg-orange-500/20 p-4 rounded-2xl text-orange-500"><Calendar size={28} /></div>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-xs mb-1">{t('currentMonth')}</p>
                    {formatCurrencyList(periodByCurrency)}
                </div>

                <div className="group bg-slate-100/40 dark:bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2rem] border border-slate-200 dark:border-white/5 shadow-2xl">
                    <div className="space-y-4">
                        <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-xs">{uiText.incomeTitle}</p>
                        {formatCurrencyList(incomeByCurrency)}
                        <div className="grid grid-cols-2 gap-2">
                            <input type="number" step="0.01" min="0" value={incomeData.amount} onChange={(e) => setIncomeData((prev) => ({ ...prev, amount: e.target.value }))} className="bg-white dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-slate-900 dark:text-white" placeholder={t('amount')} />
                            <select value={incomeData.currency} onChange={(e) => setIncomeData((prev) => ({ ...prev, currency: e.target.value }))} className="bg-white dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-slate-900 dark:text-white">
                                <option value="USD">USD</option>
                                <option value="KZT">KZT</option>
                                <option value="RUB">RUB</option>
                                <option value="EUR">EUR</option>
                            </select>
                        </div>
                        <button onClick={saveIncome} disabled={savingIncome} className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white py-2 rounded-xl font-bold transition-all">
                            {savingIncome ? uiText.saving : uiText.saveIncome}
                        </button>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{uiText.incomeHint}</p>
                        <div>
                            <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-xs mb-1">{uiText.balance}</p>
                            {formatCurrencyList(balanceByCurrency)}
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
                <div className="lg:col-span-5 bg-slate-100/40 dark:bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-slate-200 dark:border-white/5 shadow-2xl">
                    <div className="flex items-center space-x-3 mb-10">
                        <div className="w-1.5 h-6 bg-primary-500 rounded-full" />
                        <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{t('categoricalAnalysis')}</h3>
                    </div>
                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={categoryData} innerRadius={110} outerRadius={140} paddingAngle={8} dataKey="value" stroke="none">
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="lg:col-span-7 bg-slate-100/40 dark:bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-slate-200 dark:border-white/5 shadow-2xl">
                    <div className="flex items-center space-x-3 mb-10">
                        <div className="w-1.5 h-6 bg-primary-500 rounded-full" />
                        <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{t('spendingTimeline')}</h3>
                    </div>
                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dateData}>
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="amount" fill="#0ea5e9" radius={[10, 10, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
