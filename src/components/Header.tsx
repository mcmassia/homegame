import { useHomeStore } from '../stores/homeStore';
import WeeklyCountdown from './WeeklyCountdown';
import { Home } from 'lucide-react';

export default function Header() {
    const currentHome = useHomeStore((state) => state.currentHome);

    return (
        <header className="sticky top-0 bg-[var(--bg-card)] border-b border-[var(--border-color)] z-40">
            <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
                {/* Home name */}
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
                        <Home size={20} className="text-white" />
                    </div>
                    <div>
                        <h1 className="font-bold text-lg leading-tight">
                            {currentHome?.name || 'HomeGame'}
                        </h1>
                        <p className="text-xs text-[var(--text-secondary)]">
                            Código: {currentHome?.code || '------'}
                        </p>
                    </div>
                </div>

                {/* Weekly countdown */}
                <WeeklyCountdown />
            </div>
        </header>
    );
}
