import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { user as userApi } from '../api';
import {
    User, Mail, Shield, Calendar, Settings,
    Lock, Trash2, Save, AlertTriangle, CheckCircle, XCircle
} from 'lucide-react';
import CurrencySelector from '../components/CurrencySelector';

const Profile = () => {
    const { user, logout, updateUser } = useAuth();
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState('general');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    // Form states
    const [email, setEmail] = useState(user?.email || '');
    const [passwords, setPasswords] = useState({
        current: '',
        new: '',
        confirm: ''
    });

    useEffect(() => {
        if (user) {
            setEmail(user.email);
        }
    }, [user]);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });
        try {
            await userApi.updateProfile({ email });
            updateUser({ email });
            setMessage({ type: 'success', text: t('updateSuccess') });
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.message || 'Error' });
        } finally {
            setLoading(false);
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        if (passwords.new !== passwords.confirm) {
            setMessage({ type: 'error', text: 'Passwords do not match' });
            return;
        }
        setLoading(true);
        setMessage({ type: '', text: '' });
        try {
            await userApi.changePassword({
                currentPassword: passwords.current,
                newPassword: passwords.new
            });
            setMessage({ type: 'success', text: t('passwordResetSuccess') });
            setPasswords({ current: '', new: '', confirm: '' });
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.message || 'Error' });
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteAccount = async () => {
        if (window.confirm(t('confirmDeleteAccount'))) {
            try {
                await userApi.deleteAccount();
                logout();
            } catch (err) {
                alert('Failed to delete account');
            }
        }
    };

    if (!user) return null;

    const TabButton = ({ id, icon: Icon, label }) => (
        <button
            onClick={() => {
                setActiveTab(id);
                setMessage({ type: '', text: '' });
            }}
            className={`flex items-center space-x-3 px-6 py-4 rounded-2xl font-bold transition-all ${activeTab === id
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 translate-x-1'
                : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
        >
            <Icon size={20} />
            <span>{label}</span>
        </button>
    );

    return (
        <div className="max-w-6xl mx-auto animate-fade-in space-y-8">
            {/* Header Card */}
            <div className="relative h-64 bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/80 via-primary-500/50 to-transparent z-10"></div>
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_120%,rgba(14,165,233,1),transparent)] z-10"></div>

                <div className="absolute bottom-0 left-0 w-full p-12 flex items-end justify-between z-20">
                    <div className="flex items-center space-x-8">
                        <div className="relative group/avatar">
                            <div className="w-32 h-32 bg-white dark:bg-slate-900 rounded-[2.5rem] p-1.5 shadow-2xl transform transition-transform group-hover/avatar:scale-105 overflow-hidden">
                                <div className="w-full h-full bg-slate-50 dark:bg-slate-800 rounded-[2.2rem] flex items-center justify-center overflow-hidden">
                                    {user.avatarUrl ? (
                                        <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <User size={64} className="text-primary-500" />
                                    )}
                                </div>
                                <label className="absolute inset-0 bg-black/40 opacity-0 group-hover/avatar:opacity-100 flex items-center justify-center cursor-pointer transition-opacity rounded-[2.5rem]">
                                    <Save size={24} className="text-white" />
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept="image/*"
                                        onChange={async (e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                const formData = new FormData();
                                                formData.append('file', file);
                                                try {
                                                    const res = await userApi.uploadAvatar(formData);
                                                    updateUser({ avatarUrl: res.data.url });
                                                } catch (err) {
                                                    alert('Upload failed');
                                                }
                                            }
                                        }}
                                    />
                                </label>
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 border-4 border-white dark:border-slate-900 rounded-full"></div>
                        </div>
                        <div>
                            <h1 className="text-5xl font-black text-white tracking-tight mb-2 uppercase">
                                {user.username}
                            </h1>
                            <div className="flex items-center space-x-4">
                                <span className="bg-white/20 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-white/20">
                                    {user.role}
                                </span>
                                <span className="text-white/60 text-sm font-bold flex items-center">
                                    <Calendar size={14} className="mr-2" />
                                    Member since 2024
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Sidebar Navigation */}
                <div className="lg:col-span-3 space-y-3 bg-white dark:bg-slate-900/50 p-4 rounded-[2.5rem] border border-slate-200 dark:border-white/5 backdrop-blur-xl">
                    <TabButton id="general" icon={Settings} label={t('general')} />
                    <TabButton id="security" icon={Lock} label={t('security')} />
                    <div className="border-t border-slate-200 dark:border-white/5 my-4 mx-4"></div>
                    <TabButton id="danger" icon={AlertTriangle} label={t('dangerZone')} />
                </div>

                {/* Content Area */}
                <div className="lg:col-span-9 bg-white dark:bg-slate-900/50 p-12 rounded-[3rem] border border-slate-200 dark:border-white/5 shadow-2xl backdrop-blur-xl min-h-[500px] relative">

                    {message.text && (
                        <div className={`mb-8 p-4 rounded-2xl flex items-center space-x-4 animate-shake ${message.type === 'success'
                            ? 'bg-green-500/10 text-green-500 border border-green-500/20'
                            : 'bg-red-500/10 text-red-500 border border-red-500/20'
                            }`}>
                            {message.type === 'success' ? <CheckCircle size={20} /> : <XCircle size={20} />}
                            <p className="font-bold">{message.text}</p>
                        </div>
                    )}

                    {activeTab === 'general' && (
                        <div className="space-y-10 animate-fade-in-up">
                            <div>
                                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">{t('general')}</h2>
                                <p className="text-slate-500 dark:text-slate-400 font-medium">Manage your basic account identity and contact info.</p>
                            </div>

                            <form onSubmit={handleUpdateProfile} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="block text-sm font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest ml-1">
                                            {t('username')}
                                        </label>
                                        <div className="relative">
                                            <User size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                                            <input
                                                type="text"
                                                disabled
                                                className="w-full bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-white/5 rounded-2xl pl-14 pr-5 py-4 text-slate-500 font-bold opacity-60 cursor-not-allowed"
                                                value={user.username}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <label className="block text-sm font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest ml-1">
                                            {t('email')}
                                        </label>
                                        <div className="relative">
                                            <Mail size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                                            <input
                                                type="email"
                                                required
                                                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 rounded-2xl pl-14 pr-5 py-4 focus:outline-none focus:ring-4 focus:ring-primary-500/20 transition-all font-bold text-slate-900 dark:text-white"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <CurrencySelector 
                                        currentCurrency={user?.currency || 'USD'} 
                                        onCurrencyChange={(currency) => updateUser({ currency })} 
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex items-center space-x-3 bg-primary-600 hover:bg-primary-500 text-white px-8 py-4 rounded-2xl font-black transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary-500/20 disabled:opacity-50"
                                >
                                    <Save size={20} />
                                    <span>{loading ? '...' : t('updateProfile')}</span>
                                </button>
                            </form>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div className="space-y-10 animate-fade-in-up">
                            <div>
                                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">{t('security')}</h2>
                                <p className="text-slate-500 dark:text-slate-400 font-medium">Keep your account safe by updating your password regularly.</p>
                            </div>

                            <form onSubmit={handleChangePassword} className="space-y-8 max-w-xl">
                                <div className="space-y-6">
                                    <div className="space-y-3">
                                        <label className="block text-sm font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest ml-1">
                                            {t('currentPassword')}
                                        </label>
                                        <input
                                            type="password"
                                            required
                                            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-primary-500/20 transition-all font-bold"
                                            value={passwords.current}
                                            onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-3">
                                            <label className="block text-sm font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest ml-1">
                                                {t('newPassword')}
                                            </label>
                                            <input
                                                type="password"
                                                required
                                                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-primary-500/20 transition-all font-bold"
                                                value={passwords.new}
                                                onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="block text-sm font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest ml-1">
                                                Confirm
                                            </label>
                                            <input
                                                type="password"
                                                required
                                                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-primary-500/20 transition-all font-bold"
                                                value={passwords.confirm}
                                                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex items-center space-x-3 bg-slate-900 dark:bg-white dark:text-slate-900 text-white px-8 py-4 rounded-2xl font-black transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                                >
                                    <Lock size={20} />
                                    <span>{loading ? '...' : t('resetPasswordBtn')}</span>
                                </button>
                            </form>
                        </div>
                    )}

                    {activeTab === 'danger' && (
                        <div className="space-y-10 animate-fade-in-up">
                            <div className="p-8 bg-red-500/10 border border-red-500/20 rounded-[2rem] space-y-6">
                                <div className="flex items-start space-x-6">
                                    <div className="bg-red-500/20 p-4 rounded-2xl">
                                        <Trash2 className="text-red-500" size={32} />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-black text-red-500">{t('deleteAccount')}</h3>
                                        <p className="text-red-500/70 font-medium max-w-lg leading-relaxed">
                                            {t('deleteAccountDesc')}
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={handleDeleteAccount}
                                    className="flex items-center space-x-3 bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-2xl font-black transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    <Trash2 size={20} />
                                    <span>{t('deleteAccount')}</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
