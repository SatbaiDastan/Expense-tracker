import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { LogOut, LayoutDashboard, ReceiptText, User, Target } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeSwitcher from './ThemeSwitcher';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { t } = useLanguage();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-md border-b border-slate-200 dark:border-white/5 sticky top-0 z-40 px-8 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-12">
                <div className="flex items-center space-x-2 group cursor-pointer" onClick={() => navigate('/')}>
                    <div className="bg-primary-500 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-primary-500/20">
                        <LayoutDashboard size={20} className="text-white" />
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">EXPENSE<span className="text-primary-500">FLY</span></h1>
                </div>

                <div className="hidden lg:flex items-center space-x-1">
                    <Link to="/" className="px-5 py-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all flex items-center space-x-2 font-medium">
                        <LayoutDashboard size={18} />
                        <span>{t('overview')}</span>
                    </Link>
                    <Link to="/expenses" className="px-5 py-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all flex items-center space-x-2 font-medium">
                        <ReceiptText size={18} />
                        <span>{t('myExpenses')}</span>
                    </Link>
                    <Link to="/budgets" className="px-5 py-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all flex items-center space-x-2 font-medium">
                        <Target size={18} />
                        <span>{t('monthlyLimits')}</span>
                    </Link>
                    <Link to="/profile" className="px-5 py-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all flex items-center space-x-2 font-medium">
                        <User size={18} />
                        <span>{t('profileTitle')}</span>
                    </Link>
                </div>
            </div>

            <div className="flex items-center space-x-6">
                <div className="hidden md:flex items-center space-x-3">
                    <LanguageSwitcher />
                    <ThemeSwitcher />
                </div>

                <div
                    onClick={() => navigate('/profile')}
                    className="hidden sm:flex items-center space-x-3 bg-slate-100 dark:bg-white/5 px-4 py-2 rounded-2xl border border-slate-200 dark:border-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors cursor-pointer group"
                >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs ring-2 ring-slate-200 dark:ring-white/10 ring-offset-2 ring-offset-white dark:ring-offset-slate-900 group-hover:scale-110 transition-transform overflow-hidden">
                        {user?.avatarUrl ? (
                            <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                        ) : (
                            user?.username?.charAt(0).toUpperCase()
                        )}
                    </div>
                    <div className="flex flex-col text-left">
                        <span className="text-sm font-bold text-slate-900 dark:text-white leading-none mb-0.5">{user?.username}</span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider leading-none">{t('proPlan')}</span>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-red-500/20 text-slate-500 dark:text-slate-400 hover:text-red-500 transition-all border border-slate-200 dark:border-white/5"
                    title={t('logout')}
                >
                    <LogOut size={20} />
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
