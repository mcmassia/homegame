import { useAuthStore } from '../stores/authStore';
import { Chrome } from 'lucide-react';

export default function LoginPage() {
    const { signInWithGoogle, loading } = useAuthStore();

    const handleGoogleSignIn = async () => {
        try {
            await signInWithGoogle();
        } catch (error) {
            console.error('Error signing in:', error);
        }
    };

    return (
        <div className="min-h-screen min-h-dvh flex flex-col items-center justify-center p-6 bg-gradient-to-br from-primary-500 to-primary-700">
            {/* Logo & Title */}
            <div className="text-center text-white mb-12">
                <div className="w-24 h-24 bg-white/20 backdrop-blur rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <span className="text-5xl">🏠</span>
                </div>
                <h1 className="text-4xl font-extrabold mb-2">HomeGame</h1>
                <p className="text-lg opacity-90">
                    Convierte las tareas del hogar en competición
                </p>
            </div>

            {/* Features */}
            <div className="w-full max-w-sm space-y-3 mb-12">
                {[
                    { emoji: '⚡', text: 'Registro instantáneo de tareas' },
                    { emoji: '🏆', text: 'Compite con tu familia' },
                    { emoji: '📊', text: 'Rankings semanales y mensuales' },
                    { emoji: '🎉', text: '¡Diviértete limpiando!' },
                ].map((feature, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-xl px-4 py-3"
                    >
                        <span className="text-2xl">{feature.emoji}</span>
                        <span className="text-white font-medium">{feature.text}</span>
                    </div>
                ))}
            </div>

            {/* Login Button */}
            <button
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full max-w-sm flex items-center justify-center gap-3 bg-white text-gray-800 font-bold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
                {loading ? (
                    <div className="w-6 h-6 border-2 border-gray-300 border-t-primary-500 rounded-full animate-spin" />
                ) : (
                    <>
                        <Chrome size={24} className="text-primary-500" />
                        <span>Continuar con Google</span>
                    </>
                )}
            </button>

            <p className="text-sm text-white/70 mt-6 text-center">
                Al continuar, aceptas los términos de servicio
            </p>
        </div>
    );
}
