import { useAuthStore } from '../stores/authStore';
import { useHomeStore } from '../stores/homeStore';
import { LogOut, Moon, Sun, Copy, Check, Users, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function ProfilePage() {
    const { user, signOut } = useAuthStore();
    const { currentHome, members, selectedMemberId } = useHomeStore();
    const [copied, setCopied] = useState(false);
    const [isDark, setIsDark] = useState(false);

    const currentMember = members.find((m) => m.odId === selectedMemberId);

    // Check initial dark mode
    useEffect(() => {
        setIsDark(document.documentElement.classList.contains('dark'));
    }, []);

    const toggleDarkMode = () => {
        document.documentElement.classList.toggle('dark');
        setIsDark(!isDark);
        localStorage.setItem('theme', isDark ? 'light' : 'dark');
    };

    const copyHomeCode = () => {
        if (currentHome?.code) {
            navigator.clipboard.writeText(currentHome.code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleSignOut = async () => {
        try {
            await signOut();
        } catch (error) {
            console.error('Error signing out:', error);
        }
    };

    return (
        <div className="p-4 max-w-lg mx-auto">
            <h1 className="text-2xl font-bold mb-4">Perfil</h1>

            {/* User card */}
            <div className="bg-[var(--bg-card)] rounded-2xl p-4 shadow-card mb-4">
                <div className="flex items-center gap-4">
                    {user?.photoURL ? (
                        <img
                            src={user.photoURL}
                            alt={user.displayName}
                            className="w-16 h-16 rounded-full"
                        />
                    ) : (
                        <div
                            className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                            style={{ backgroundColor: currentMember?.color + '30' || '#ddd' }}
                        >
                            {currentMember?.emoji || '👤'}
                        </div>
                    )}

                    <div className="flex-1">
                        <h2 className="font-bold text-lg">{user?.displayName || 'Usuario'}</h2>
                        <p className="text-sm text-[var(--text-secondary)]">{user?.email}</p>
                        {currentMember?.isAdmin && (
                            <span className="inline-block mt-1 text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 px-2 py-0.5 rounded-full font-semibold">
                                Admin
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Home info */}
            <div className="bg-[var(--bg-card)] rounded-2xl p-4 shadow-card mb-4">
                <h3 className="font-bold text-lg flex items-center gap-2 mb-4">
                    <Users size={20} className="text-primary-500" />
                    Tu Hogar
                </h3>

                <div className="space-y-4">
                    <div>
                        <p className="text-sm text-[var(--text-secondary)]">Nombre</p>
                        <p className="font-semibold">{currentHome?.name || 'Sin hogar'}</p>
                    </div>

                    <div>
                        <p className="text-sm text-[var(--text-secondary)]">Código para invitar</p>
                        <div className="flex items-center gap-2 mt-1">
                            <code className="flex-1 bg-gray-100 dark:bg-dark-border px-4 py-2 rounded-lg font-mono font-bold text-lg tracking-widest">
                                {currentHome?.code || '------'}
                            </code>
                            <button
                                onClick={copyHomeCode}
                                className="p-3 rounded-lg bg-gray-100 dark:bg-dark-border hover:bg-gray-200 dark:hover:bg-dark-card transition-colors"
                            >
                                {copied ? (
                                    <Check size={20} className="text-green-500" />
                                ) : (
                                    <Copy size={20} className="text-[var(--text-secondary)]" />
                                )}
                            </button>
                        </div>
                    </div>

                    <div>
                        <p className="text-sm text-[var(--text-secondary)]">Miembros ({members.length})</p>
                        <div className="flex gap-2 mt-2 flex-wrap">
                            {members.map((member) => (
                                <div
                                    key={member.odId}
                                    className="flex items-center gap-2 px-3 py-2 rounded-lg"
                                    style={{ backgroundColor: member.color + '20' }}
                                >
                                    <span className="text-xl">{member.emoji}</span>
                                    <span className="text-sm font-medium">{member.name}</span>
                                    {member.isAdmin && (
                                        <span className="text-xs bg-yellow-400 text-yellow-900 px-1.5 py-0.5 rounded font-bold">
                                            Admin
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Settings */}
            <div className="bg-[var(--bg-card)] rounded-2xl shadow-card overflow-hidden mb-4">
                <h3 className="font-bold text-lg flex items-center gap-2 p-4 border-b border-[var(--border-color)]">
                    <Settings size={20} className="text-[var(--text-secondary)]" />
                    Ajustes
                </h3>

                {/* Dark mode toggle */}
                <button
                    onClick={toggleDarkMode}
                    className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-dark-border transition-colors"
                >
                    <div className="flex items-center gap-3">
                        {isDark ? <Moon size={20} /> : <Sun size={20} />}
                        <span className="font-medium">Modo oscuro</span>
                    </div>
                    <div
                        className={`w-12 h-7 rounded-full p-1 transition-colors ${isDark ? 'bg-primary-500' : 'bg-gray-300'
                            }`}
                    >
                        <div
                            className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${isDark ? 'translate-x-5' : 'translate-x-0'
                                }`}
                        />
                    </div>
                </button>
            </div>

            {/* Sign out */}
            <button
                onClick={handleSignOut}
                className="w-full flex items-center justify-center gap-2 py-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-2xl font-semibold hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
            >
                <LogOut size={20} />
                Cerrar sesión
            </button>
        </div>
    );
}
