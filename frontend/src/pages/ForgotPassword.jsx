import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../api';
import { useLanguage } from '../context/LanguageContext';
import { KeyRound, ArrowLeft } from 'lucide-react';
import LanguageSwitcher from '../components/LanguageSwitcher';
import ThemeSwitcher from '../components/ThemeSwitcher';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { t } = useLanguage();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');
        try {
            await auth.resetPassword({ email, newPassword });
            setMessage(t('passwordResetSuccess'));
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Error updating password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-8 bg-white dark:bg-slate-950 transition-colors duration-500">
            <div className="absolute top-8 right-8 z-50 flex items-center space-x-3">
                <LanguageSwitcher />
                <ThemeSwitcher />
            </div>

            <div className="w-full max-w-md">
                <div className="bg-slate-50 dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-primary-500"></div>

                    <div className="flex flex-col items-center mb-10 text-center">
                        <div className="bg-primary-500/10 p-4 rounded-2xl mb-6 transform rotate-12 transition-transform hover:rotate-0">
                            <KeyRound size={40} className="text-primary-500" />
                        </div>
                        <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-2">
                            {t('forgotPasswordTitle')}
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 font-medium px-4">
                            {t('forgotPasswordDesc')}
                        </p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl mb-6 text-sm font-medium animate-shake">
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className="bg-green-500/10 border border-green-500/50 text-green-500 p-4 rounded-xl mb-6 text-sm font-medium">
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300 ml-1">
                                {t('email')}
                            </label>
                            <input
                                type="email"
                                required
                                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-primary-500/20 transition-all placeholder-slate-400 dark:placeholder-slate-600 text-slate-900 dark:text-white font-medium"
                                placeholder="example@mail.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300 ml-1">
                                {t('newPassword')}
                            </label>
                            <input
                                type="password"
                                required
                                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-primary-500/20 transition-all placeholder-slate-400 dark:placeholder-slate-600 text-slate-900 dark:text-white font-medium"
                                placeholder="••••••••"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary-600 hover:bg-primary-500 text-white font-black py-4 rounded-2xl transition-all transform hover:shadow-[0_8px_30px_rgb(14,165,233,0.3)] active:scale-[0.98] disabled:opacity-50"
                        >
                            {loading ? '...' : t('resetPasswordBtn')}
                        </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-slate-200 dark:border-white/5 text-center">
                        <Link to="/login" className="inline-flex items-center text-primary-500 hover:text-primary-400 font-bold transition-colors">
                            <ArrowLeft size={16} className="mr-2" />
                            {t('backToLogin')}
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
