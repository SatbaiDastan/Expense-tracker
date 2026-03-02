import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../api';
import { useLanguage } from '../context/LanguageContext';
import { UserPlus } from 'lucide-react';
import LanguageSwitcher from '../components/LanguageSwitcher';
import ThemeSwitcher from '../components/ThemeSwitcher';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const { t } = useLanguage();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await auth.register(formData);
            setSuccess(true);
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || t('registrationFailed'));
        }
    };

    return (
        <div className="min-h-screen flex relative">
            <div className="absolute top-8 right-8 z-50 flex items-center space-x-3">
                <LanguageSwitcher />
                <ThemeSwitcher />
            </div>

            {/* Left Side: Information/Illustration (Desktop only) */}
            <div className="hidden lg:flex lg:w-1/2 bg-primary-600 items-center justify-center p-12 text-white">
                <div className="max-w-md">
                    <h1 className="text-5xl font-black mb-6 leading-tight font-sans tracking-tight">{t('masterFinances')}</h1>
                    <p className="text-xl text-primary-100 mb-8 font-medium">
                        {t('joinThousands')}
                    </p>
                    <div className="space-y-6">
                        <div className="flex items-center space-x-4">
                            <div className="bg-white/10 p-2 rounded-lg">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                            </div>
                            <span className="text-lg font-medium">{t('realTimeAnalytics')}</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="bg-white/10 p-2 rounded-lg">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                            </div>
                            <span className="text-lg font-medium">{t('secureAuth')}</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="bg-white/10 p-2 rounded-lg">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
                            </div>
                            <span className="text-lg font-medium">{t('customCategories')}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white dark:bg-slate-950">
                <div className="w-full max-w-md bg-slate-50 dark:bg-slate-900 p-10 rounded-3xl shadow-2xl border border-slate-200 dark:border-white/5">
                    <div className="flex flex-col items-center mb-10">
                        <div className="bg-primary-500/10 p-4 rounded-2xl mb-4">
                            <UserPlus size={40} className="text-primary-500" />
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{t('createAccount')}</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Start your journey to financial freedom</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl mb-6 text-sm">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="bg-green-500/10 border border-green-500/50 text-green-500 p-4 rounded-xl mb-6 text-sm">
                            {t('successRedirect')}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">{t('username')}</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder-slate-400 dark:placeholder-slate-600 text-slate-900 dark:text-white"
                                placeholder="johndoe"
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">{t('email')}</label>
                            <input
                                type="email"
                                required
                                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder-slate-400 dark:placeholder-slate-600 text-slate-900 dark:text-white"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">{t('password')}</label>
                            <input
                                type="password"
                                required
                                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder-slate-400 dark:placeholder-slate-600 text-slate-900 dark:text-white"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-4 rounded-xl mt-6 transition-all transform hover:translate-y-[-2px] active:translate-y-[0] shadow-lg shadow-primary-600/20"
                        >
                            {t('signUp')}
                        </button>
                    </form>

                    <p className="text-center text-slate-400 mt-10 font-medium">
                        {t('alreadyHaveAccount')}{' '}
                        <Link to="/login" className="text-primary-500 font-bold hover:text-primary-400 transition-colors">
                            {t('loginHere')}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
