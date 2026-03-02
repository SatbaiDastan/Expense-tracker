import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { LogIn } from 'lucide-react';
import LanguageSwitcher from '../components/LanguageSwitcher';
import ThemeSwitcher from '../components/ThemeSwitcher';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [currentSlide, setCurrentSlide] = useState(0);
    const { login } = useAuth();
    const { t } = useLanguage();
    const navigate = useNavigate();

    const quotes = ['livingTerms', 'quote1', 'quote2', 'quote3'];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % quotes.length);
        }, 2000);
        return () => clearInterval(timer);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await auth.login({ username, password });
            login(response.data);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="min-h-screen flex relative">
            <div className="absolute top-8 right-8 z-50 flex items-center space-x-3">
                <LanguageSwitcher />
                <ThemeSwitcher />
            </div>

            {/* Left Side: Illustration & Branding (Desktop) */}
            <div className="hidden lg:flex lg:w-1/2 bg-slate-100 dark:bg-slate-900 items-center justify-center p-12 border-r border-slate-200 dark:border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.1),transparent)] pointer-events-none"></div>
                <div className="max-w-md relative z-10 text-center uppercase tracking-widest">
                    <div className="bg-primary-500/10 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-10 transform rotate-12">
                        <LogIn size={48} className="text-primary-500 transform -rotate-12" />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-4">Expense Tracker</h1>
                    <div className="h-24 flex items-center justify-center">
                        <p key={currentSlide} className="text-slate-600 dark:text-slate-400 font-medium normal-case tracking-normal text-lg animate-fade-in">
                            "{t(quotes[currentSlide])}"
                        </p>
                    </div>
                    <div className="mt-12 flex justify-center space-x-2">
                        {quotes.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentSlide(i)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentSlide ? 'bg-primary-500 w-6' : 'bg-slate-700 hover:bg-slate-600'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Side: Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white dark:bg-slate-950">
                <div className="w-full max-w-md">
                    <div className="mb-10 lg:hidden flex justify-center">
                        <div className="bg-primary-500/10 p-3 rounded-xl mb-4">
                            <LogIn size={32} className="text-primary-500" />
                        </div>
                    </div>

                    <div className="text-left mb-10">
                        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">{t('welcomeBack')}</h2>
                        <p className="text-slate-500 dark:text-slate-400">{t('enterDetails')}</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl mb-8 text-sm flex items-center">
                            <span className="mr-2">⚠️</span> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">{t('username')}</label>
                            <input
                                type="text"
                                required
                                placeholder="Enter your username"
                                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all placeholder-slate-400 dark:placeholder-slate-600 text-slate-900 dark:text-white"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>
                        <div>
                            <div className="flex justify-between mb-2">
                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t('password')}</label>
                                <Link to="/forgot-password" size="sm" className="text-xs font-semibold text-primary-500 hover:text-primary-400">{t('forgotPassword')}</Link>
                            </div>
                            <input
                                type="password"
                                required
                                placeholder="••••••••"
                                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all placeholder-slate-400 dark:placeholder-slate-600 text-slate-900 dark:text-white"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <div className="flex items-center">
                            <input type="checkbox" id="remember" className="w-4 h-4 rounded border-slate-800 bg-slate-900 text-primary-500 focus:ring-primary-500" />
                            <label htmlFor="remember" className="ml-2 text-sm text-slate-400 font-medium">{t('rememberMe')}</label>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-4 rounded-xl transition-all transform hover:shadow-lg hover:shadow-primary-600/30 active:scale-[0.98]"
                        >
                            {t('signIn')}
                        </button>
                    </form>

                    <p className="text-center text-slate-400 mt-10 font-medium">
                        {t('dontHaveAccount')}{' '}
                        <Link to="/register" className="text-primary-500 hover:text-primary-400 font-bold ml-1 transition-colors">
                            {t('signupFree')}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
