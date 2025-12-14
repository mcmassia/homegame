import { useState } from 'react';
import { useHomeStore } from '../stores/homeStore';
import { useAuthStore } from '../stores/authStore';
import { userColors, avatarEmojis } from '../data/mockData';
import { Home, Users, ArrowRight } from 'lucide-react';

type Step = 'choice' | 'create' | 'join' | 'profile';

interface OnboardingPageProps {
    initialStep?: Step;
}

export default function OnboardingPage({ initialStep = 'choice' }: OnboardingPageProps) {
    const [step, setStep] = useState<Step>(initialStep);
    const [homeName, setHomeName] = useState('');
    const [joinCode, setJoinCode] = useState('');
    const [userName, setUserName] = useState('');
    const [selectedEmoji, setSelectedEmoji] = useState('👤');
    const [selectedColor, setSelectedColor] = useState(userColors[0]);
    const [loading, setLoading] = useState(false);

    const { createHome, joinHome, addMember } = useHomeStore();
    const user = useAuthStore((state) => state.user);

    const handleCreate = async () => {
        if (!homeName.trim() || !user) return;
        setLoading(true);
        try {
            await createHome(homeName, user.id);
            setStep('profile');
        } catch (error) {
            console.error('Error creating home:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleJoin = async () => {
        if (!joinCode.trim() || !user) return;
        setLoading(true);
        try {
            await joinHome(joinCode, user.id);
            setStep('profile');
        } catch (error) {
            console.error('Error joining home:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCompleteProfile = async () => {
        if (!userName.trim() || !user) return;
        setLoading(true);
        try {
            // Check if user is admin (creator of the home)
            const currentHome = useHomeStore.getState().currentHome;
            const isAdmin = currentHome?.adminId === user.id;

            await addMember({
                odId: user.id,
                homeId: currentHome?.id || 'current',
                name: userName,
                emoji: selectedEmoji,
                color: selectedColor,
                isAdmin,
            });
            // Navigate to dashboard (handled by App.tsx auth check)
            window.location.reload();
        } catch (error) {
            console.error('Error completing profile:', error);
        } finally {
            setLoading(false);
        }
    };

    if (step === 'choice') {
        return (
            <div className="min-h-screen min-h-dvh flex flex-col items-center justify-center p-6">
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <span className="text-4xl">🏠</span>
                    </div>
                    <h1 className="text-2xl font-bold mb-2">¡Bienvenido!</h1>
                    <p className="text-[var(--text-secondary)]">
                        ¿Qué te gustaría hacer?
                    </p>
                </div>

                <div className="w-full max-w-sm space-y-4">
                    <button
                        onClick={() => setStep('create')}
                        className="w-full flex items-center gap-4 p-4 bg-[var(--bg-card)] rounded-2xl shadow-card hover:shadow-lg transition-all group"
                    >
                        <div className="w-14 h-14 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                            <Home size={28} className="text-primary-500" />
                        </div>
                        <div className="flex-1 text-left">
                            <p className="font-bold">Crear un hogar</p>
                            <p className="text-sm text-[var(--text-secondary)]">
                                Empieza tu propia competición
                            </p>
                        </div>
                        <ArrowRight className="text-[var(--text-secondary)] group-hover:text-primary-500 transition-colors" />
                    </button>

                    <button
                        onClick={() => setStep('join')}
                        className="w-full flex items-center gap-4 p-4 bg-[var(--bg-card)] rounded-2xl shadow-card hover:shadow-lg transition-all group"
                    >
                        <div className="w-14 h-14 bg-user-purple/20 rounded-xl flex items-center justify-center">
                            <Users size={28} className="text-user-purple" />
                        </div>
                        <div className="flex-1 text-left">
                            <p className="font-bold">Unirse a un hogar</p>
                            <p className="text-sm text-[var(--text-secondary)]">
                                Tengo un código de invitación
                            </p>
                        </div>
                        <ArrowRight className="text-[var(--text-secondary)] group-hover:text-primary-500 transition-colors" />
                    </button>
                </div>
            </div>
        );
    }

    if (step === 'create') {
        return (
            <div className="min-h-screen min-h-dvh flex flex-col items-center justify-center p-6">
                <div className="w-full max-w-sm">
                    <button
                        onClick={() => setStep('choice')}
                        className="text-[var(--text-secondary)] mb-6"
                    >
                        ← Volver
                    </button>

                    <h1 className="text-2xl font-bold mb-2">Crear tu hogar</h1>
                    <p className="text-[var(--text-secondary)] mb-8">
                        Dale un nombre a tu hogar
                    </p>

                    <input
                        type="text"
                        value={homeName}
                        onChange={(e) => setHomeName(e.target.value)}
                        placeholder="Ej: Casa García"
                        className="w-full px-4 py-4 rounded-xl border border-[var(--border-color)] bg-transparent text-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all mb-4"
                        autoFocus
                    />

                    <button
                        onClick={handleCreate}
                        disabled={loading || !homeName.trim()}
                        className="btn-primary w-full disabled:opacity-50"
                    >
                        {loading ? 'Creando...' : 'Continuar'}
                    </button>
                </div>
            </div>
        );
    }

    if (step === 'join') {
        return (
            <div className="min-h-screen min-h-dvh flex flex-col items-center justify-center p-6">
                <div className="w-full max-w-sm">
                    <button
                        onClick={() => setStep('choice')}
                        className="text-[var(--text-secondary)] mb-6"
                    >
                        ← Volver
                    </button>

                    <h1 className="text-2xl font-bold mb-2">Unirse a un hogar</h1>
                    <p className="text-[var(--text-secondary)] mb-8">
                        Introduce el código de 6 caracteres
                    </p>

                    <input
                        type="text"
                        value={joinCode}
                        onChange={(e) => setJoinCode(e.target.value.toUpperCase().slice(0, 6))}
                        placeholder="ABC123"
                        className="w-full px-4 py-4 rounded-xl border border-[var(--border-color)] bg-transparent text-2xl text-center font-mono tracking-widest focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all mb-4"
                        maxLength={6}
                        autoFocus
                    />

                    <button
                        onClick={handleJoin}
                        disabled={loading || joinCode.length !== 6}
                        className="btn-primary w-full disabled:opacity-50"
                    >
                        {loading ? 'Buscando...' : 'Unirse'}
                    </button>
                </div>
            </div>
        );
    }

    if (step === 'profile') {
        return (
            <div className="min-h-screen min-h-dvh flex flex-col items-center justify-center p-6">
                <div className="w-full max-w-sm">
                    <h1 className="text-2xl font-bold mb-2">Tu perfil</h1>
                    <p className="text-[var(--text-secondary)] mb-8">
                        ¿Cómo te llamamos?
                    </p>

                    {/* Preview */}
                    <div className="flex justify-center mb-6">
                        <div
                            className="w-24 h-24 rounded-full flex items-center justify-center text-5xl ring-4"
                            style={{
                                backgroundColor: selectedColor + '30',
                                ['--tw-ring-color' as string]: selectedColor,
                            }}
                        >
                            {selectedEmoji}
                        </div>
                    </div>

                    {/* Name */}
                    <input
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="Tu nombre"
                        className="w-full px-4 py-4 rounded-xl border border-[var(--border-color)] bg-transparent text-lg text-center focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all mb-6"
                        autoFocus
                    />

                    {/* Emoji selector */}
                    <p className="text-sm font-semibold mb-2">Elige un avatar</p>
                    <div className="flex flex-wrap gap-2 mb-6 max-h-24 overflow-y-auto">
                        {avatarEmojis.map((emoji) => (
                            <button
                                key={emoji}
                                onClick={() => setSelectedEmoji(emoji)}
                                className={`w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all ${selectedEmoji === emoji
                                    ? 'ring-2 ring-primary-500 bg-primary-100 dark:bg-primary-900/30 scale-110'
                                    : 'bg-gray-100 dark:bg-dark-border hover:bg-gray-200 dark:hover:bg-dark-card'
                                    }`}
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>

                    {/* Color selector */}
                    <p className="text-sm font-semibold mb-2">Elige tu color</p>
                    <div className="flex gap-2 flex-wrap mb-8">
                        {userColors.map((color) => (
                            <button
                                key={color}
                                onClick={() => setSelectedColor(color)}
                                className={`w-10 h-10 rounded-xl transition-all ${selectedColor === color ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : ''
                                    }`}
                                style={{ backgroundColor: color }}
                            />
                        ))}
                    </div>

                    <button
                        onClick={handleCompleteProfile}
                        disabled={loading || !userName.trim()}
                        className="btn-primary w-full disabled:opacity-50"
                    >
                        {loading ? 'Guardando...' : '¡Empezar!'}
                    </button>
                </div>
            </div>
        );
    }

    return null;
}
